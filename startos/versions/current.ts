import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.84.2:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.84.2, a security release that updates its bundled Node.js runtime to fix a vulnerability in JSON parsing. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.84.2',
    es_ES:
      'Ghost actualizado a 6.84.2, una versión de seguridad que actualiza su entorno de ejecución Node.js incluido para corregir una vulnerabilidad en el análisis de JSON. Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.84.2',
    de_DE:
      'Ghost auf 6.84.2 aktualisiert, eine Sicherheitsversion, die die mitgelieferte Node.js-Laufzeitumgebung aktualisiert, um eine Schwachstelle beim Parsen von JSON zu beheben. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.84.2',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.84.2, wydania bezpieczeństwa, które aktualizuje dołączone środowisko uruchomieniowe Node.js w celu usunięcia luki w parsowaniu JSON. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.84.2',
    fr_FR:
      'Ghost mis à jour vers 6.84.2, une version de sécurité qui met à jour son environnement d’exécution Node.js intégré pour corriger une vulnérabilité dans l’analyse JSON. Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.84.2',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
