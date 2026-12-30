import { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import { MYSQL_DATADIR } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup (optional) ========================
   *
   * In this section, we fetch any resources or run any desired preliminary commands.
   */
  console.info(i18n('Starting Ghost!'))

  const store = await storeJson.read().const(effects)
  if (!store) {
    throw new Error(i18n('store.json.env not found'))
  }
  const {
    env: { database__connection__password, privacy__useTinfoil },
    smtp,
  } = store

  const url = await primaryUrl.bestUsable(effects).const()
  if (!url) {
    throw new Error(
      i18n(
        'Ghost cannot start without a primary URL. Run the Set Primary Url action, then start the service.',
      ),
    )
  }

  let smtpCredentials: T.SmtpValue | null = null

  if (smtp.selection === 'system') {
    smtpCredentials = await sdk.getSystemSmtp(effects).const()
    const customFrom = smtp.value.customFrom as string | undefined
    if (smtpCredentials && customFrom) smtpCredentials.from = customFrom
  } else if (smtp.selection === 'custom') {
    const { host, from, username, password, security } =
      smtp.value.provider.value
    smtpCredentials = {
      host,
      from,
      username,
      password: password ?? null,
      port: Number(security.value.port),
      security: security.selection,
    }
  }

  let smtpEnv = {} as SMTP_ENV
  if (smtpCredentials) {
    const implicitTls = smtpCredentials.security === 'tls'
    smtpEnv = {
      mail__transport: 'SMTP',
      mail__options__host: smtpCredentials.host,
      mail__options__port: String(smtpCredentials.port),
      mail__options__auth__user: smtpCredentials.username,
      mail__options__secure: String(implicitTls),
      mail__options__requireTLS: String(!implicitTls),
      mail__from: smtpCredentials.from,
    }
    if (smtpCredentials.password) {
      smtpEnv['mail__options__auth__pass'] = smtpCredentials.password
    }
  }

  const mysqlSub = sdk.SubContainer.of(
    effects,
    { imageId: 'mysql' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.mysql,
      subpath: null,
      mountpoint: MYSQL_DATADIR,
      readonly: false,
    }),
    'db-sub',
  )

  /**
   * ======================== Daemons ========================
   *
   * In this section, we create one or more daemons that define the service runtime.
   *
   * Each daemon defines its own health check, which can optionally be exposed to the user.
   */

  const { exitCode: freshCheck } = await mysqlSub.exec([
    'test',
    '-f',
    `${MYSQL_DATADIR}/ibdata1`,
  ])
  const freshInstall = freshCheck !== 0

  const daemons = sdk.Daemons.of(effects)
    .addDaemon('mysql', {
      subcontainer: mysqlSub,
      exec: {
        command: sdk.useEntrypoint(['--bind-address=127.0.0.1']),
        env: {
          MYSQL_ROOT_PASSWORD: database__connection__password,
          MYSQL_DATABASE: 'ghost',
        },
      },
      ready: {
        display: i18n('Ghost Database'),
        fn: async (signal) => {
          const { exitCode } = await mysqlSub.exec(
            [
              'mysql',
              '-h',
              '127.0.0.1',
              '-u',
              'root',
              `-p${database__connection__password}`,
              '-e',
              'SELECT 1',
            ],
            { abort: signal },
          )

          return {
            result: exitCode === 0 ? 'success' : 'starting',
            message:
              exitCode === 0
                ? i18n('The database is ready')
                : freshInstall
                  ? i18n(
                      'Initializing fresh database. This can take a while...',
                    )
                  : i18n('Initializing database...'),
          }
        },
      },
      requires: [],
    })
    .addDaemon('ghost', {
      subcontainer: sdk.SubContainer.of(
        effects,
        { imageId: 'ghost' },
        sdk.Mounts.of().mountVolume({
          volume: sdk.volumes.content,
          subpath: null,
          mountpoint: '/var/lib/ghost/content',
          readonly: false,
        }),
        'ghost-sub',
      ),
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          NODE_ENV: 'production',
          url,
          database__client: 'mysql',
          database__connection__host: 'localhost',
          database__connection__password,
          database__connection__database: 'ghost',
          privacy__useTinfoil: String(privacy__useTinfoil),
          privacy__useUpdateCheck: 'false',
          // SMTP delivery failures must not disable staff verification.
          security__staffDeviceVerification: String(smtpCredentials !== null),
          referrerPolicy: 'no-referrer',
          ...smtpEnv,
        },
      },
      ready: {
        display: i18n('Ghost Server'),
        fn: async (signal) => {
          const res = await mysqlSub.exec(
            [
              'mysql',
              '-u',
              'root',
              `-p${database__connection__password}`,
              'ghost',
              '-e',
              "SELECT 1 FROM settings WHERE `key` = 'db_hash' LIMIT 1;",
              '--silent',
              '--skip-column-names',
            ],
            { abort: signal },
          )

          const stdout = (res.stdout as string).trim()
          const stderr = (res.stderr as string).toLowerCase()

          const initializing =
            stderr.includes("can't connect") ||
            stderr.includes('connection refused') ||
            stderr.includes('unknown database') ||
            stderr.includes("doesn't exist") ||
            stdout === ''

          if (stdout === '1') {
            return {
              result: 'success',
              message: i18n('Ghost is ready'),
            }
          } else if (initializing) {
            return {
              result: 'loading',
              message: i18n(
                'Initializing fresh schema. This can take a while...',
              ),
            }
          } else {
            return {
              result: 'failure',
              message: i18n('Ghost encountered an error'),
            }
          }
        },
      },
      requires: ['mysql'],
    })

    .addHealthCheck('admin-portal', {
      ready: {
        display: i18n('Admin Portal'),
        fn: async () => ({
          result: 'success',
          message: i18n(
            'Login will only succeed at ${url}/ghost. Use the "Set Primary URL" Action to select a different URL.',
            { url },
          ),
        }),
      },
      requires: ['ghost'],
    })
    .addHealthCheck('members', {
      ready: {
        display: i18n('Member/Subscriber Login'),
        fn: async () =>
          smtpCredentials
            ? {
                result: 'success',
                message: i18n(
                  'SMTP configured. Email delivery is not checked.',
                ),
              }
            : {
                result: 'disabled',
                message: i18n(
                  'SMTP required for member/subscriber login. Use the SMTP action to enable.',
                ),
              },
      },
      requires: ['ghost'],
    })

  return daemons
})

type SMTP_ENV = {
  mail__transport?: string
  mail__options__host?: string
  mail__options__port?: string
  mail__options__auth__user?: string
  mail__options__auth__pass?: string
  mail__options__secure?: string
  mail__options__requireTLS?: string
  mail__from?: string
}
