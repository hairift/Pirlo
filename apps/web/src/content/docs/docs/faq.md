---
title: FAQ
description: Find answers about data storage, backups, installation, auto-updates, and Postman compatibility.
---

Quick answers to the most common questions about licensing, privacy, installation, backups, and migrating from Postman.

## Is Pirlo free?

Yes — free and open source under the [MIT license](https://github.com/hairift/Pirlo/blob/main/LICENSE), on macOS, Windows, and Linux. The full desktop application source is at [hairift/Pirlo](https://github.com/hairift/Pirlo), which is also where releases are published. You can read it, [build it yourself](https://github.com/hairift/Pirlo#building-from-source), or [contribute](https://github.com/hairift/Pirlo/blob/main/CONTRIBUTING.md).

## Is my data sent anywhere?

Pirlo is local-first: requests, collections, history, environments, and secrets live on disk. There is no account system, Pirlo cloud sync, analytics, or telemetry.

Network traffic still occurs for actions that inherently need it: requests and realtime connections you start, OAuth authorization/token calls, GraphQL introspection, Git fetch/pull/push/clone operations, OpenAPI/WSDL URL imports and sync checks, secret manager lookups, AI provider requests you configure, and release update checks. See [Privacy & security](/privacy/) for the complete list.

## Where is my data stored?

| Platform | Path |
|----------|------|
| macOS | `~/Library/Application Support/Pirlo/` |
| Windows | `%APPDATA%\Pirlo\` |
| Linux | `~/.config/Pirlo/` |

The local profile is an AES-256-GCM encrypted JSON envelope stored as `requests.json`, not SQLite. Pirlo also writes `request-store.key` as a `0600` recovery copy of the encryption key. Where available, the same key is additionally stored in macOS Keychain, Windows DPAPI, or Linux libsecret.

Folder/Git workspace YAML is intentionally readable so it can be reviewed and committed. Sensitive values are replaced by `{{pirloSecret:...}}` placeholders and retained in the encrypted local profile.

## How do I export and back up my data?

Use **Settings → General → Data → Export all data** for a portable Pirlo backup. It includes profile data, history, cookies, and selected preferences. The plaintext file can contain secrets. Collection exports are for interoperability and do not include runtime history or cookies.

For an exact disk-level backup, quit Pirlo and copy the data directory with both `requests.json` and its matching `request-store.key`. Back up external workspace repositories separately.

See [Backup & recovery](/docs/guides/backup-recovery/) for contents, exclusions, migration, and destructive restore behavior.

## macOS says "the app can't be opened"

Download a fresh copy from the [official releases page](https://github.com/hairift/Pirlo/releases/latest) and [verify the file](/docs/getting-started/installation/verify/). See [macOS installation troubleshooting](/docs/troubleshooting/installation/#macos-pirlo-not-opened-or-apple-could-not-verify-pirlo) if the warning persists.

## Windows SmartScreen warns about the installer

The NSIS installer is not currently Authenticode-signed, so SmartScreen may flag it. Confirm that it came from the official releases page, verify its checksum, then use **More info → Run anyway** only if you trust the download.

## Auto-updates aren't working

- Check manually from **Settings → About**.
- If you want background installation, choose **Install automatically** in **Settings → About → Update mode**.
- Make sure `https://github.com/hairift/Pirlo/releases/latest/download/latest.json` is reachable — corporate proxies sometimes block GitHub release downloads.
- If you're on an unreleased dev build, auto-update is disabled by design.

## Postman compatibility — what doesn't carry over?

See [Migrating from Postman](/docs/getting-started/migrating/postman/). Short version: Pirlo imports Postman v2 JSON exports and Postman v3 Native Git folders. Common `pm.*` scripts import into Pirlo's sandboxed script fields — including `pm.sendRequest`, `pm.collectionVariables`, and `CryptoJS` request signing — and code-free [assertions](/docs/guides/scripting/assertions/) cover routine response checks. What still needs a rewrite: scripts that `require` a Node.js module or external package, anything using `async`/`await` or `setTimeout`, Visualizers, and cloud-only Postman features. Monitors have no direct equivalent — use the [CLI](/docs/guides/cli-runner/) on a schedule. Mock servers do have one, and it is local: Pirlo serves a collection's [saved examples](/docs/guides/examples/) over HTTP on your own machine. See [Mock server](/docs/guides/mock-server/).

## How do I report a bug?

[Open an issue](https://github.com/hairift/Pirlo/issues) with:

- Version (Settings → About).
- Platform and OS version.
- Steps to reproduce.
- Anonymized request if relevant (strip auth + sensitive bodies).
