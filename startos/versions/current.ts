import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.85.0:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.85.0, which adds Cloudflare challenge support to member signup and sign-in. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.85.0',
    es_ES:
      'Ghost actualizado a 6.85.0, que añade compatibilidad con el desafío de Cloudflare en el registro e inicio de sesión de miembros. Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.85.0',
    de_DE:
      'Ghost auf 6.85.0 aktualisiert, mit Unterstützung für die Cloudflare-Challenge bei der Registrierung und Anmeldung von Mitgliedern. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.85.0',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.85.0, która dodaje obsługę wyzwania Cloudflare przy rejestracji i logowaniu członków. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.85.0',
    fr_FR:
      'Ghost mis à jour vers 6.85.0, qui ajoute la prise en charge du défi Cloudflare à l’inscription et à la connexion des membres. Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.85.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
