import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.85.2:0',
  releaseNotes: {
    en_US: `Updated Ghost to 6.85.2 and turned on sign-in codes for staff when SMTP is configured.

**Before updating**

- Check that Ghost can send email using the selected encryption mode (TLS or STARTTLS) and that each staff member can receive it at their account address
- If you get locked out, disable SMTP with the "Configure SMTP" action

**Security**

- Returning staff signing in with a password on a new device must enter an emailed code
- In Settings → Staff, you can also require the code on trusted devices when staff sign in with a password
- Members who enter too many wrong sign-in codes must use the link in the email or request a new code

Also includes minor fixes and dependency updates.

[Full upstream release notes](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    es_ES: `Ghost actualizado a 6.85.2 y activados los códigos de inicio de sesión para el personal cuando SMTP está configurado.

**Antes de actualizar**

- Compruebe que Ghost puede enviar correo con el modo de cifrado seleccionado (TLS o STARTTLS) y que cada miembro del personal puede recibirlo en la dirección de su cuenta
- Si pierde el acceso, desactive SMTP con la acción "Configurar SMTP"

**Seguridad**

- Tras su primer inicio de sesión, el personal debe introducir un código enviado por correo al iniciar sesión con una contraseña en un dispositivo nuevo
- En Settings → Staff también se puede exigir el código al iniciar sesión con una contraseña en dispositivos de confianza
- Los miembros que fallen demasiadas veces el código de inicio de sesión deben usar el enlace del correo o solicitar un código nuevo

También incluye correcciones menores y actualizaciones de dependencias.

[Notas completas de la versión original](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    de_DE: `Ghost auf 6.85.2 aktualisiert und Anmeldecodes für Mitarbeiter aktiviert, wenn SMTP eingerichtet ist.

**Vor dem Update**

- Prüfen Sie, ob Ghost E-Mails mit der gewählten Verschlüsselung (TLS oder STARTTLS) senden kann und alle Mitarbeiter E-Mails unter ihrer Kontoadresse empfangen können
- Falls Sie ausgesperrt sind, deaktivieren Sie SMTP über die Aktion "SMTP konfigurieren"

**Sicherheit**

- Nach der ersten Anmeldung benötigen Mitarbeiter bei der Anmeldung mit Passwort auf einem neuen Gerät einen Code per E-Mail
- Unter Settings → Staff können Sie den Code bei der Anmeldung mit Passwort auch auf vertrauenswürdigen Geräten verlangen
- Mitglieder, die zu oft einen falschen Anmeldecode eingeben, müssen den Link in der E-Mail verwenden oder einen neuen Code anfordern

Enthält außerdem kleinere Fehlerbehebungen und aktualisierte Abhängigkeiten.

[Vollständige Versionshinweise](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    pl_PL: `Zaktualizowano Ghost do wersji 6.85.2 i włączono kody logowania dla personelu, gdy SMTP jest skonfigurowane.

**Przed aktualizacją**

- Sprawdź, czy Ghost może wysyłać pocztę w wybranym trybie szyfrowania (TLS lub STARTTLS) i czy każdy członek personelu może odbierać wiadomości na adres przypisany do konta
- W razie utraty dostępu wyłącz SMTP za pomocą akcji "Konfiguracja SMTP"

**Bezpieczeństwo**

- Po pierwszym zalogowaniu personel musi podać kod z e-maila przy logowaniu hasłem na nowym urządzeniu
- W Settings → Staff możesz wymagać kodu przy logowaniu hasłem również na zaufanych urządzeniach
- Członkowie, którzy zbyt wiele razy podadzą błędny kod logowania, muszą użyć linku z wiadomości e-mail lub poprosić o nowy kod

Zawiera też drobne poprawki i aktualizacje zależności.

[Pełne informacje o wydaniu](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
    fr_FR: `Ghost mis à jour vers 6.85.2, avec les codes de connexion activés pour le personnel lorsque SMTP est configuré.

**Avant la mise à jour**

- Vérifiez que Ghost peut envoyer des e-mails avec le chiffrement choisi (TLS ou STARTTLS) et que chaque membre du personnel peut les recevoir à l’adresse de son compte
- En cas de blocage, désactivez SMTP avec l'action « Configurer SMTP »

**Sécurité**

- Après leur première connexion, les membres du personnel doivent saisir un code reçu par e-mail lorsqu’ils se connectent avec un mot de passe depuis un nouvel appareil
- Dans Settings → Staff, vous pouvez aussi exiger le code lors des connexions par mot de passe depuis un appareil de confiance
- Les membres qui saisissent trop de codes de connexion erronés doivent utiliser le lien reçu par e-mail ou demander un nouveau code

Comprend aussi des corrections mineures et des mises à jour de dépendances.

[Notes de version complètes](https://github.com/TryGhost/Ghost/releases/tag/v6.85.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
