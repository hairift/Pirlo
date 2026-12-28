---
title: "Filesystem backup"
description: "Copy Pirlo's data directory for an exact backup, and keep the encrypted profile and its key together."
---

For an exact copy of everything Pirlo stores, back up its data directory with the app closed.

Quit Pirlo before copying its data directory:

| Platform | Default location |
|----------|------------------|
| macOS | `~/Library/Application Support/Pirlo/` |
| Windows | `%APPDATA%\Pirlo\` |
| Linux | `~/.config/Pirlo/` or `$XDG_CONFIG_HOME/Pirlo/` |

Keep at least these files together:

- `requests.json` - encrypted local profile.
- `request-store.key` - matching recovery copy of the encryption key.
- `request-store.key.dpapi` on Windows, when present.
- `request-view.json`, when present - the open tabs and the active request, saved on their own so switching requests does not rewrite `requests.json`. It holds request ids only, and the next full save folds it back into `requests.json`.
- `preferences.json` and the rest of the app-data directory for the most complete local restore.

Back up folder-backed workspaces and cloned Git repositories separately when they live outside the app-data directory.

## See also

- [Recover an encrypted profile](/docs/guides/backup-recovery/recover/)
- [Export all data](/docs/guides/backup-recovery/export/)
- [Data and storage](/docs/troubleshooting/storage/)
