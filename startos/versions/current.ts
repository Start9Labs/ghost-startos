import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.85.2:1',
  releaseNotes: {
    en_US: `Turns on sign-in codes for staff when SMTP is configured.

**Before updating**

- Check that Ghost can send email using the selected encryption mode (TLS or STARTTLS) and that each staff member can receive it at their account address
- If you get locked out, disable SMTP with the "Configure SMTP" action

**Security**

- Returning staff signing in with a password on a new device must enter an emailed code
- In Settings → Staff, you can also require the code on trusted devices when staff sign in with a password`,
    es_ES: `Activa los códigos de inicio de sesión para el personal cuando SMTP está configurado.

**Antes de actualizar**

- Compruebe que Ghost puede enviar correo con el modo de cifrado seleccionado (TLS o STARTTLS) y que cada miembro del personal puede recibirlo en la dirección de su cuenta
- Si pierde el acceso, desactive SMTP con la acción "Configurar SMTP"

**Seguridad**

- Tras su primer inicio de sesión, el personal debe introducir un código enviado por correo al iniciar sesión con una contraseña en un dispositivo nuevo
- En Settings → Staff también se puede exigir el código al iniciar sesión con una contraseña en dispositivos de confianza`,
    de_DE: `Aktiviert Anmeldecodes für Mitarbeiter, wenn SMTP eingerichtet ist.

**Vor dem Update**

- Prüfen Sie, ob Ghost E-Mails mit der gewählten Verschlüsselung (TLS oder STARTTLS) senden kann und alle Mitarbeiter E-Mails unter ihrer Kontoadresse empfangen können
- Falls Sie ausgesperrt sind, deaktivieren Sie SMTP über die Aktion "SMTP konfigurieren"

**Sicherheit**

- Nach der ersten Anmeldung benötigen Mitarbeiter bei der Anmeldung mit Passwort auf einem neuen Gerät einen Code per E-Mail
- Unter Settings → Staff können Sie den Code bei der Anmeldung mit Passwort auch auf vertrauenswürdigen Geräten verlangen`,
    pl_PL: `Włącza kody logowania dla personelu, gdy SMTP jest skonfigurowane.

**Przed aktualizacją**

- Sprawdź, czy Ghost może wysyłać pocztę w wybranym trybie szyfrowania (TLS lub STARTTLS) i czy każdy członek personelu może odbierać wiadomości na adres przypisany do konta
- W razie utraty dostępu wyłącz SMTP za pomocą akcji "Konfiguracja SMTP"

**Bezpieczeństwo**

- Po pierwszym zalogowaniu personel musi podać kod z e-maila przy logowaniu hasłem na nowym urządzeniu
- W Settings → Staff możesz wymagać kodu przy logowaniu hasłem również na zaufanych urządzeniach`,
    fr_FR: `Active les codes de connexion pour le personnel lorsque SMTP est configuré.

**Avant la mise à jour**

- Vérifiez que Ghost peut envoyer des e-mails avec le chiffrement choisi (TLS ou STARTTLS) et que chaque membre du personnel peut les recevoir à l’adresse de son compte
- En cas de blocage, désactivez SMTP avec l'action « Configurer SMTP »

**Sécurité**

- Après leur première connexion, les membres du personnel doivent saisir un code reçu par e-mail lorsqu’ils se connectent avec un mot de passe depuis un nouvel appareil
- Dans Settings → Staff, vous pouvez aussi exiger le code lors des connexions par mot de passe depuis un appareil de confiance`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
