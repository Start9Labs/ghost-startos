import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.83.0:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.83.0. Gift buyers can change a scheduled gift’s delivery details, and automations gain a "label added" trigger. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.83.0',
    es_ES:
      'Ghost actualizado a 6.83.0. Quienes compran un regalo pueden cambiar los datos de entrega de un regalo programado, y las automatizaciones incorporan el disparador "etiqueta añadida". Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.83.0',
    de_DE:
      'Ghost auf 6.83.0 aktualisiert. Käufer eines Geschenks können die Zustelldaten eines geplanten Geschenks ändern, und Automatisierungen erhalten den Auslöser „Label hinzugefügt“. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.83.0',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.83.0. Kupujący prezent mogą zmienić dane doręczenia zaplanowanego prezentu, a automatyzacje zyskują wyzwalacz „dodano etykietę”. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.83.0',
    fr_FR:
      'Ghost mis à jour vers 6.83.0. Les acheteurs d’un cadeau peuvent modifier les détails de livraison d’un cadeau programmé, et les automatisations gagnent un déclencheur « étiquette ajoutée ». Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.83.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
