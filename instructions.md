# Ghost

## Documentation

- [Ghost documentation](https://ghost.org/docs/) — upstream guides for setup, publishing, themes, integrations, and the Admin / Content APIs.

## What you get on StartOS

- A **Primary UI** interface serving your Ghost blog at `/`.
- An **Admin UI** interface that lands on the same Ghost instance at `/ghost`, where you create posts, manage staff, and configure the site.
- A bundled MySQL sidecar — you never configure or log into a database.
- **Tinfoil mode on by default**: Gravatars, update checks, RPC pinging, structured data, and third-party integrations are disabled out of the box. Toggle it from Actions if you want them back.

## Getting set up

1. Ghost will not start until you choose its primary URL. Run the **Set Primary Url** task and pick an address from the dropdown — your `.local` address, or a custom clearnet domain you've added to the Primary UI interface (add the domain first). Ghost enforces single-origin admin login, so the admin panel will only accept logins at the URL you choose here. Then start Ghost.
2. Open the **Admin UI** interface. You will land on `/ghost` and be prompted to create the site owner account — set a name, email, and password.
3. For staff sign-in codes or member and subscriber logins, run **Configure SMTP** and provide credentials. Ghost emails sign-in links to members. The **Member/Subscriber Login** health check shows whether SMTP is configured; it does not check whether email arrives.
4. With SMTP configured, returning staff need an emailed code when signing in with a password on a new device. Give each staff account an email address its owner can read. To also require a code on trusted devices, turn on **Require email 2FA codes** under **Settings → Staff** in the admin. The first sign-in still does not require a code.
5. Start writing.

## Using Ghost

### Interfaces

- **Primary UI** — the public site. Share this address with readers and subscribers.
- **Admin UI** — the same Ghost instance opened at `/ghost`. Use this to publish, manage staff, configure themes, and connect integrations. Log in only at the primary URL (see **Set Primary Url** above); other URLs will fail with an origin mismatch. **Open UI** opens Ghost at the primary URL.

### Actions

- **Set Primary Url** — pick which of your available Ghost URLs (LAN, Tor, custom domains) Ghost should treat as canonical. The chosen URL is used for outbound links, invite emails, RSS feeds, and is the only URL at which admin login is accepted. If your chosen URL's hostname ever disappears (e.g. a clearnet domain you removed), Ghost stops and StartOS posts a critical task asking you to choose a new one before Ghost can run again. A change of port alone, as after a restore, is followed without asking.
- **Configure SMTP** — choose system SMTP or provide your own credentials for account email. The mail server must support the selected encryption mode (TLS or STARTTLS). If staff sign-in codes do not arrive, fix SMTP or select **Disabled** to regain staff access without codes. This also stops member sign-in emails. Clearing the system SMTP that Ghost uses has the same effect until you restore it.
- **Enable Tinfoil Mode / Disable Tinfoil Mode** — toggle Ghost's privacy hardening. With tinfoil mode on, Ghost will not contact third parties for Gravatars, update checks, RPC pings, structured data, or built-in integrations; some upstream UI elements that rely on these may not render. It is on by default, and switching it restarts Ghost if it is running.
- **Reset Owner Password** — generate a new random password for the site owner account and display it once. Use it to rotate or replace a lost password. It does not affect other staff accounts or turn off sign-in codes.
