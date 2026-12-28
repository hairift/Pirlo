---
title: "Connect an assistant"
description: "Add Pirlo to Claude Code, Codex, Cursor, VS Code and other AI clients with one command."
---

One command adds Pirlo to every AI client it finds on your machine: Claude Code, Claude Desktop, Codex, Cursor, VS Code, Windsurf and Gemini CLI.

```bash
npx -y @pirlo/cli mcp install --env Local
```

It prints what it changed in each client's config and leaves everything else in those files as it was. Run it again after changing the flags and it updates the entries; run `pirlo mcp uninstall` to take them out. Name clients to set up only those, such as `pirlo mcp install cursor codex`, and add `--dry-run` to see the changes first.

| Flag | Meaning |
|------|---------|
| `--env NAME` | Environment the server uses when a call does not name one. |
| `--workspace DIR` | Serve this workspace instead of the one the app has open. |
| `--read-only` | Install the server with only the tools that read and run. |
| `--project` | Write the project's shared config instead of yours. See below. |
| `--command PATH` | How clients start Pirlo: `npx`, or the path to a `pirlo` binary. |
| `--name NAME` | Server name in the clients' config, `pirlo` by default. |
| `--dry-run` | Show what would change, change nothing. |

When the Pirlo app is installed, clients start the server from the app's own binary, even if you ran the command through `npx`: apps opened from the Dock or Start menu often cannot find `npx`. Without the app, they start it with `npx -y @pirlo/cli`. Claude Code is set up with `claude mcp add` when the `claude` command is available, and otherwise in `~/.claude.json`. A config file with comments in it is not changed; Pirlo prints the entry to add by hand instead. Restart Claude Desktop, Windsurf and running Claude Code sessions to pick up the change.

## Share it with your team

Run it with `--project` in a repository that holds a Pirlo workspace, and it writes the project's own config instead: `.mcp.json`, which Claude Code and VS Code read, and `.cursor/mcp.json` when the project uses Cursor. Commit them, and everyone who opens the repository in one of those clients gets the Pirlo server for that workspace.

```bash
npx -y @pirlo/cli mcp install --project --env Local
```

It finds the workspace in the current folder or a folder right inside it, such as `./api-tests`, and records it as a relative path. The entries always start Pirlo with `npx`, so they work on every teammate's machine.

## See also

- [MCP tools](/docs/guides/mcp-server/tools/)
- [Read-only mode and protected environments](/docs/guides/mcp-server/permissions/)
- [Configure an MCP client manually](/docs/guides/mcp-server/manual-setup/)
