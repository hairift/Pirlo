---
title: "Configure an MCP client manually"
description: "Add the Pirlo MCP server to Claude Code, Codex, Cursor and other clients by editing their config."
---

If `pirlo mcp install` does not support your client, or you prefer to edit its configuration yourself, add the server by hand.

## By hand

**Claude Code**

```bash
claude mcp add pirlo -- npx -y @pirlo/cli mcp --env Local
```

**Codex** (CLI, IDE extension and desktop app share one config)

```bash
codex mcp add pirlo -- npx -y @pirlo/cli mcp --env Local
```

or in `~/.codex/config.toml`:

```toml
[mcp_servers.pirlo]
command = "npx"
args = ["-y", "@pirlo/cli", "mcp", "--env", "Local"]
```

**Claude Desktop, Cursor and other clients with a JSON config** (`claude_desktop_config.json`, `.cursor/mcp.json`, …)

```json
{
  "mcpServers": {
    "pirlo": {
      "command": "npx",
      "args": ["-y", "@pirlo/cli", "mcp", "--env", "Local"]
    }
  }
}
```

## Without Node.js

The desktop app is the same server. Point the client at its binary instead of `npx`: `/Applications/Pirlo.app/Contents/MacOS/pirlo` on macOS, or the installed `pirlo` executable on Linux and Windows.

```bash
claude mcp add pirlo -- /Applications/Pirlo.app/Contents/MacOS/pirlo mcp --env Local
```

With no workspace argument, the server uses the workspace the app has open, including the secret values the app keeps on this machine. To serve a different [Git-backed workspace](/docs/guides/git-workspaces/), pass its folder (the one that contains `pirlo.yml`) as the first argument:

```bash
pirlo mcp ~/code/payments-api/pirlo --env Staging
```

The workspace is read again on every call, so a request you edit in the app is what the assistant runs next. In the other direction, the app notices files the assistant wrote and reloads them. If you were editing at that moment, both changes are kept: see [Working alongside the app](/docs/guides/mcp-server/sessions/#working-alongside-the-app).
