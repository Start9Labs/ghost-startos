import { smtpPrefill } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec } = sdk

// Optional action text fields reject empty strings.
function optionalText(value: string | null | undefined) {
  return value || null
}

export const inputSpec = InputSpec.of({
  smtp: sdk.inputSpecConstants.smtpInputSpec,
})

export const manageSmtp = sdk.Action.withInput(
  // id
  'manage-smtp',

  // metadata
  async ({ effects }) => ({
    name: i18n('Configure SMTP'),
    description: i18n(
      'Add SMTP credentials so Ghost can send account-related emails. Members and subscribers can log in only once SMTP is configured.',
    ),
    warning: i18n(
      'Staff may need an emailed code to sign in. If codes do not arrive, fix SMTP or select Disabled. Disabling SMTP also stops member sign-in emails.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async () => {
    const smtp = await storeJson.read((s) => s.smtp).once()
    if (smtp?.selection === 'system') {
      smtp.value.customFrom = optionalText(smtp.value.customFrom)
    } else if (smtp?.selection === 'custom') {
      const credentials = smtp.value.provider.value
      credentials.password = optionalText(credentials.password)
    }
    return { smtp: smtpPrefill(smtp) }
  },
  // the execution function
  async ({ effects, input }) =>
    storeJson.update(effects, (s) => s && { ...s, smtp: input.smtp }),
)
