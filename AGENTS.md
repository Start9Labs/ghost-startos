# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `security__staffDeviceVerification` tied to SMTP, never a bare `true`.** Ghost emails the verification code, so without SMTP enabling it locks staff out.
- **`reset-password` needs both temp subcontainers** — the hash must come from the Ghost image's own bcrypt, and the write goes through the MySQL image.
- **Don't replace the `ghost` health check with an HTTP probe** — only the `db_hash` row tells a first-start schema initialisation from a failure.
