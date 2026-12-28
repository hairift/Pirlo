---
title: "Git workspaces"
description: "Fix Git push/pull authentication, locked workspaces after conflicts or YAML errors, and missing local secrets."
---

Diagnose authentication, conflict, YAML diagnostic, and secret-placeholder issues in Git-backed workspaces.

## Pull, push, or API specs fetch fails with an authentication error

Pirlo runs your system `git` binary for Git workspaces and Git-backed API specs.

1. Run `git fetch` in a terminal inside the repository folder to confirm your SSH key, credential helper, or HTTPS token works outside Pirlo.
2. On macOS, ensure your SSH key is loaded in the Apple keychain (`ssh-add --apple-use-keychain ~/.ssh/id_ed25519`) so GUI apps can use it without an interactive passphrase prompt.
3. For a self-signed internal Git server, configure `git config --global http.sslCAInfo /path/to/ca.pem` — Pirlo's **Settings → Certificates** does not override system `git`.

## Workspace is locked and edits are disabled

Pirlo pauses editing on a workspace whenever Git reports merge conflicts or when a YAML file fails validation after a hand edit.

- **Merge conflicts:** Open the **Git** panel, resolve each conflicted hunk (Accept ours, Accept theirs, or edit manually), and continue or abort the Git operation.
- **YAML diagnostics:** Open the **Git** panel and check the diagnostics list. Click **Edit YAML** on the flagged file to fix the missing or invalid field; Pirlo reloads the workspace automatically once it saves cleanly.

## Teammates see `{{pirloSecret:...}}` placeholders or empty credentials

That is expected: Pirlo never writes secret values into shared Git YAML files. Each teammate either:

- Enters their own local value in Pirlo (stored encrypted on their machine), or
- Switches the variable to a [secret manager](/docs/guides/environments/secret-managers/) so Pirlo fetches the value using each person's own Vault, 1Password, or cloud credentials.

## `git init` run in a terminal is not shown yet

If you ran `git init` outside Pirlo on an existing folder workspace, switch focus back to the Pirlo window — Pirlo re-checks Git state when the window regains focus and activates the **Git** panel.

## See also

- [Conflicts and diagnostics](/docs/guides/git-workspaces/conflicts/)
- [Daily Git flow](/docs/guides/git-workspaces/workflow/)
- [Secrets and Git behavior](/docs/reference/pirlo-yaml-format/secrets/)
