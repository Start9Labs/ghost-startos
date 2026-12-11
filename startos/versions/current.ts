import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.82.0:1',
  releaseNotes: {
    en_US: 'Fixed a hang that could keep Ghost from starting or stopping.',
    es_ES:
      'Se corrigió un bloqueo que podía impedir el inicio o la detención de Ghost.',
    de_DE:
      'Behebt einen Fehler, durch den Ghost beim Starten oder Stoppen hängen bleiben konnte.',
    pl_PL:
      'Naprawiono błąd, który mógł powodować zawieszanie się Ghost podczas uruchamiania lub zatrzymywania.',
    fr_FR:
      'Correction d’un blocage qui pouvait empêcher le démarrage ou l’arrêt de Ghost.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
