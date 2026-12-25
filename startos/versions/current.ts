import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.85.1:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.85.1, a maintenance release that updates bundled dependencies. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.85.1',
    es_ES:
      'Ghost actualizado a 6.85.1, una versión de mantenimiento que actualiza las dependencias incluidas. Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.85.1',
    de_DE:
      'Ghost auf 6.85.1 aktualisiert, eine Wartungsversion mit aktualisierten Abhängigkeiten. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.85.1',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.85.1, wydania konserwacyjnego z zaktualizowanymi zależnościami. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.85.1',
    fr_FR:
      'Ghost mis à jour vers 6.85.1, une version de maintenance qui met à jour les dépendances incluses. Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.85.1',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
