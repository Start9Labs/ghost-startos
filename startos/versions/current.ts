import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.84.1:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.84.1, a maintenance release with minor bug fixes and dependency updates. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.84.1',
    es_ES:
      'Ghost actualizado a 6.84.1, una versión de mantenimiento con correcciones de errores menores y actualizaciones de dependencias. Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.84.1',
    de_DE:
      'Ghost auf 6.84.1 aktualisiert, eine Wartungsversion mit kleineren Fehlerbehebungen und aktualisierten Abhängigkeiten. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.84.1',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.84.1, wydania serwisowego z drobnymi poprawkami błędów i aktualizacjami zależności. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.84.1',
    fr_FR:
      'Ghost mis à jour vers 6.84.1, une version de maintenance avec des corrections de bugs mineurs et des mises à jour de dépendances. Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.84.1',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
