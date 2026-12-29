import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.85.2:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.85.2. Tightens security around member sign-in codes: after too many wrong attempts, the member must use the link in the email or request a new code. Also includes minor fixes and dependency updates. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.85.2',
    es_ES:
      'Ghost actualizado a 6.85.2. Refuerza la seguridad de los códigos de inicio de sesión de los miembros: tras demasiados intentos fallidos, el miembro debe usar el enlace del correo o solicitar un código nuevo. También incluye correcciones menores y actualizaciones de dependencias. Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.85.2',
    de_DE:
      'Ghost auf 6.85.2 aktualisiert. Anmeldecodes für Mitglieder sind besser abgesichert: Nach zu vielen Fehlversuchen muss das Mitglied den Link in der E-Mail verwenden oder einen neuen Code anfordern. Enthält außerdem kleinere Fehlerbehebungen und aktualisierte Abhängigkeiten. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.85.2',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.85.2. Wzmocniono zabezpieczenia kodów logowania członków: po zbyt wielu błędnych próbach członek musi użyć linku z wiadomości e-mail lub poprosić o nowy kod. Zawiera też drobne poprawki i aktualizacje zależności. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.85.2',
    fr_FR:
      'Ghost mis à jour vers 6.85.2. Renforce la sécurité des codes de connexion des membres : après trop de tentatives erronées, le membre doit utiliser le lien reçu par e-mail ou demander un nouveau code. Comprend aussi des corrections mineures et des mises à jour de dépendances. Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.85.2',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
