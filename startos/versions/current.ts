import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.82.0:0',
  releaseNotes: {
    en_US: `Updated Ghost to 6.82.0.

- New: email a post to a chosen segment of members
- New: attach up to four images to social web notes and replies
- Security: signing in on a newly verified device starts a fresh staff session
- Fix: members whose email had surrounding spaces were added twice
- Fix: unpaid or repeated Stripe donations were recorded
- Fix: clicking a card in the editor moved the cursor to the start of the post

[Full upstream release notes](https://github.com/TryGhost/Ghost/releases/tag/v6.82.0)`,
    es_ES: `Actualiza Ghost a 6.82.0.

- Nuevo: envía una publicación por correo a un segmento de miembros que elijas
- Nuevo: adjunta hasta cuatro imágenes a notas y respuestas de la web social
- Seguridad: iniciar sesión en un dispositivo recién verificado inicia una nueva sesión de personal
- Corrección: los miembros con espacios alrededor de su correo se añadían dos veces
- Corrección: se registraban donaciones de Stripe impagadas o repetidas
- Corrección: hacer clic en una tarjeta del editor movía el cursor al inicio de la publicación

[Notas completas de la versión original](https://github.com/TryGhost/Ghost/releases/tag/v6.82.0)`,
    de_DE: `Aktualisiert Ghost auf 6.82.0.

- Neu: Beiträge per E-Mail an ein ausgewähltes Mitgliedersegment senden
- Neu: bis zu vier Bilder an Notizen und Antworten im Social Web anhängen
- Sicherheit: Die Anmeldung auf einem neu verifizierten Gerät startet eine neue Mitarbeitersitzung
- Behoben: Mitglieder mit Leerzeichen um ihre E-Mail-Adresse wurden doppelt hinzugefügt
- Behoben: Unbezahlte oder wiederholte Stripe-Spenden wurden erfasst
- Behoben: Ein Klick auf eine Karte im Editor setzte den Cursor an den Anfang des Beitrags

[Vollständige Upstream-Versionshinweise](https://github.com/TryGhost/Ghost/releases/tag/v6.82.0)`,
    pl_PL: `Aktualizuje Ghost do 6.82.0.

- Nowość: wysyłanie wpisu e-mailem do wybranego segmentu członków
- Nowość: do czterech obrazów w notatkach i odpowiedziach w sieci społecznościowej
- Bezpieczeństwo: logowanie na nowo zweryfikowanym urządzeniu rozpoczyna nową sesję personelu
- Poprawka: członkowie ze spacjami wokół adresu e-mail byli dodawani dwukrotnie
- Poprawka: rejestrowano nieopłacone lub powtórzone darowizny Stripe
- Poprawka: kliknięcie karty w edytorze przenosiło kursor na początek wpisu

[Pełne informacje o wydaniu upstream](https://github.com/TryGhost/Ghost/releases/tag/v6.82.0)`,
    fr_FR: `Met à jour Ghost vers 6.82.0.

- Nouveau : envoi d'un article par e-mail à un segment de membres choisi
- Nouveau : jusqu'à quatre images dans les notes et réponses du web social
- Sécurité : la connexion sur un appareil nouvellement vérifié démarre une nouvelle session du personnel
- Correction : les membres dont l'e-mail était entouré d'espaces étaient ajoutés deux fois
- Correction : des dons Stripe impayés ou répétés étaient enregistrés
- Correction : cliquer sur une carte dans l'éditeur déplaçait le curseur au début de l'article

[Notes de version complètes du projet amont](https://github.com/TryGhost/Ghost/releases/tag/v6.82.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
