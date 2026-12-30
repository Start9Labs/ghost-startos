import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.85.2:0',
  releaseNotes: {
    en_US: `Updated Ghost to 6.85.2 and turned on sign-in codes for staff when SMTP is configured.

**Before updating**

- Check that Ghost can send email and that each staff account has an email address its owner can read
- If you get locked out, disable SMTP with the "Configure SMTP" action

**Security**

- Staff signing in from a new device must enter a code sent by email
- New setting under Settings → Staff: require email 2FA codes on all staff logins
- Members who enter too many wrong sign-in codes must use the link in the email or request a new code

Also includes minor fixes and dependency updates.

[Full upstream release notes](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    es_ES: `Ghost actualizado a 6.85.2 y activados los códigos de inicio de sesión para el personal cuando SMTP está configurado.

**Antes de actualizar**

- Compruebe que Ghost puede enviar correo y que cada cuenta del personal tiene una dirección de correo que su titular puede leer
- Si pierde el acceso, desactive SMTP con la acción "Configurar SMTP"

**Seguridad**

- El personal que inicie sesión desde un dispositivo nuevo debe introducir un código enviado por correo
- Nuevo ajuste en Settings → Staff: exigir códigos 2FA por correo en todos los inicios de sesión del personal
- Los miembros que fallen demasiadas veces el código de inicio de sesión deben usar el enlace del correo o solicitar un código nuevo

También incluye correcciones menores y actualizaciones de dependencias.

[Notas completas de la versión original](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    de_DE: `Ghost auf 6.85.2 aktualisiert und Anmeldecodes für Mitarbeiter aktiviert, wenn SMTP eingerichtet ist.

**Vor dem Update**

- Prüfen Sie, dass Ghost E-Mails senden kann und jedes Mitarbeiterkonto eine E-Mail-Adresse hat, deren Postfach die Person lesen kann
- Falls Sie ausgesperrt sind, deaktivieren Sie SMTP über die Aktion "SMTP konfigurieren"

**Sicherheit**

- Mitarbeiter müssen bei der Anmeldung von einem neuen Gerät einen per E-Mail gesendeten Code eingeben
- Neue Einstellung unter Settings → Staff: E-Mail-2FA-Codes für alle Mitarbeiteranmeldungen verlangen
- Mitglieder, die zu oft einen falschen Anmeldecode eingeben, müssen den Link in der E-Mail verwenden oder einen neuen Code anfordern

Enthält außerdem kleinere Fehlerbehebungen und aktualisierte Abhängigkeiten.

[Vollständige Versionshinweise](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    pl_PL: `Zaktualizowano Ghost do wersji 6.85.2 i włączono kody logowania dla personelu, gdy SMTP jest skonfigurowane.

**Przed aktualizacją**

- Sprawdź, czy Ghost może wysyłać e-maile i czy każde konto personelu ma adres e-mail, do którego skrzynki jego właściciel ma dostęp
- W razie utraty dostępu wyłącz SMTP za pomocą akcji "Konfiguracja SMTP"

**Bezpieczeństwo**

- Personel logujący się z nowego urządzenia musi podać kod wysłany e-mailem
- Nowe ustawienie w Settings → Staff: wymagaj kodów 2FA przy każdym logowaniu personelu
- Członkowie, którzy zbyt wiele razy podadzą błędny kod logowania, muszą użyć linku z wiadomości e-mail lub poprosić o nowy kod

Zawiera też drobne poprawki i aktualizacje zależności.

[Pełne informacje o wydaniu](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    fr_FR: `Ghost mis à jour vers 6.85.2, avec les codes de connexion activés pour le personnel lorsque SMTP est configuré.

**Avant la mise à jour**

- Vérifiez que Ghost peut envoyer des e-mails et que chaque compte du personnel a une adresse e-mail que son titulaire peut consulter
- En cas de blocage, désactivez SMTP avec l'action « Configurer SMTP »

**Sécurité**

- Le personnel qui se connecte depuis un nouvel appareil doit saisir un code envoyé par e-mail
- Nouveau réglage dans Settings → Staff : exiger les codes 2FA par e-mail à chaque connexion du personnel
- Les membres qui saisissent trop de codes de connexion erronés doivent utiliser le lien reçu par e-mail ou demander un nouveau code

Comprend aussi des corrections mineures et des mises à jour de dépendances.

[Notes de version complètes](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
