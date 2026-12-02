import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.80.0:0',
  releaseNotes: {
    en_US: `Updated Ghost to 6.80.0.

**Features**

- Comment analytics.
- A Replies tab on social web profiles, and the option to use your site's domain as your Bluesky handle.
- Negating a group of conditions in filters, and headings in the call to action card.

**Fixes**

- Pasting into an empty heading or at the start of a heading now keeps the heading and the pasted content.
- Site exports now include Stripe Checkout settings and custom fields.
- Fixed paid signups and checkouts failing on long buyer names or Stripe metadata limits, partial refunds marking gifts as refunded, and sites sharing a Stripe account completing each other's checkouts.
- Animated PNG uploads keep their animation, and expired complimentary access is removed on time.
- Free newsletter subscribers load faster in Members, and their CSV exports start without delay.

[Full upstream release notes](https://github.com/TryGhost/Ghost/releases/tag/v6.80.0)`,
    es_ES: `Actualiza Ghost a 6.80.0.

**Novedades**

- Analíticas de comentarios.
- Una pestaña de Respuestas en los perfiles de la web social y la opción de usar el dominio de tu sitio como identificador de Bluesky.
- Negación de un grupo de condiciones en los filtros y encabezados en la tarjeta de llamada a la acción.

**Correcciones**

- Pegar en un encabezado vacío o al inicio de un encabezado ahora conserva el encabezado y el contenido pegado.
- Las exportaciones del sitio ahora incluyen los ajustes de Stripe Checkout y los campos personalizados.
- Corrige los registros y pagos que fallaban con nombres de comprador largos o por los límites de metadatos de Stripe, los reembolsos parciales que marcaban regalos como reembolsados, y los sitios que comparten una cuenta de Stripe completando los pagos de otros.
- Las subidas de PNG animados conservan su animación y el acceso de cortesía caducado se retira a tiempo.
- Los suscriptores gratuitos del boletín cargan más rápido en Miembros y sus exportaciones CSV comienzan sin demora.

[Notas completas de la versión original](https://github.com/TryGhost/Ghost/releases/tag/v6.80.0)`,
    de_DE: `Aktualisiert Ghost auf 6.80.0.

**Neuerungen**

- Kommentar-Analysen.
- Ein Antworten-Tab in Social-Web-Profilen und die Option, die Domain der Website als Bluesky-Handle zu verwenden.
- Negieren einer Gruppe von Bedingungen in Filtern und Überschriften in der Call-to-Action-Karte.

**Fehlerbehebungen**

- Einfügen in eine leere Überschrift oder am Anfang einer Überschrift behält jetzt die Überschrift und den eingefügten Inhalt bei.
- Website-Exporte enthalten jetzt die Stripe-Checkout-Einstellungen und benutzerdefinierte Felder.
- Behebt fehlschlagende kostenpflichtige Anmeldungen und Checkouts bei langen Käufernamen oder Stripe-Metadatenlimits, Teilerstattungen, die Geschenke als erstattet markierten, und Websites mit gemeinsamem Stripe-Konto, die gegenseitig ihre Checkouts abschlossen.
- Hochgeladene animierte PNGs behalten ihre Animation, und abgelaufener kostenloser Zugang wird rechtzeitig entfernt.
- Kostenlose Newsletter-Abonnenten laden unter Mitglieder schneller, und ihre CSV-Exporte starten ohne Verzögerung.

[Vollständige Upstream-Versionshinweise](https://github.com/TryGhost/Ghost/releases/tag/v6.80.0)`,
    pl_PL: `Aktualizuje Ghost do 6.80.0.

**Nowości**

- Analityka komentarzy.
- Karta Odpowiedzi w profilach sieci społecznościowej oraz możliwość używania domeny witryny jako identyfikatora Bluesky.
- Negowanie grupy warunków w filtrach oraz nagłówki w karcie wezwania do działania.

**Poprawki**

- Wklejanie do pustego nagłówka lub na początku nagłówka zachowuje teraz nagłówek i wklejoną treść.
- Eksporty witryny zawierają teraz ustawienia Stripe Checkout i pola niestandardowe.
- Naprawia nieudane płatne rejestracje i zakupy przy długich nazwiskach kupujących lub limitach metadanych Stripe, częściowe zwroty oznaczające prezenty jako zwrócone oraz witryny współdzielące konto Stripe, które finalizowały nawzajem swoje zakupy.
- Przesłane animowane pliki PNG zachowują animację, a wygasły bezpłatny dostęp jest usuwany na czas.
- Darmowi subskrybenci newslettera ładują się szybciej w sekcji Członkowie, a ich eksporty CSV zaczynają się bez opóźnień.

[Pełne informacje o wydaniu upstream](https://github.com/TryGhost/Ghost/releases/tag/v6.80.0)`,
    fr_FR: `Met à jour Ghost vers 6.80.0.

**Nouveautés**

- Statistiques des commentaires.
- Un onglet Réponses sur les profils du web social et la possibilité d'utiliser le domaine du site comme identifiant Bluesky.
- La négation d'un groupe de conditions dans les filtres et des titres dans la carte d'appel à l'action.

**Corrections**

- Coller dans un titre vide ou au début d'un titre conserve désormais le titre et le contenu collé.
- Les exports du site incluent désormais les réglages de Stripe Checkout et les champs personnalisés.
- Corrige les inscriptions et paiements qui échouaient avec un nom d'acheteur trop long ou les limites de métadonnées de Stripe, les remboursements partiels qui marquaient les cadeaux comme remboursés, et les sites partageant un compte Stripe qui finalisaient les paiements les uns des autres.
- Les PNG animés téléversés conservent leur animation et l'accès gratuit expiré est retiré à temps.
- Les abonnés gratuits à la newsletter se chargent plus vite dans Membres et leurs exports CSV démarrent sans délai.

[Notes de version complètes du projet amont](https://github.com/TryGhost/Ghost/releases/tag/v6.80.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
