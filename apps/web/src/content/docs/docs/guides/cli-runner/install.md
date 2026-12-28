---
title: "Install the CLI"
description: "Install the Pirlo CLI from npm on a CI runner or any machine with Node.js, without the desktop app."
---

The `pirlo` command runs collections, load tests and the MCP server without the app window, on your machine or a CI runner.

## Install

On a CI runner or any machine with Node.js 18 or later, use the npm package. It has prebuilt binaries for macOS, Linux and Windows on x64 and arm64, and needs no desktop app:

```bash
npx -y @pirlo/cli run ./my-workspace --env CI
```

or install it once and call `pirlo` directly:

```bash
npm install -g @pirlo/cli
pirlo run ./my-workspace --env CI
```

The desktop app is the CLI as well. If it is installed, `/Applications/Pirlo.app/Contents/MacOS/pirlo run` on macOS, or the `pirlo` executable on Linux and Windows, works the same way.

### `EACCES: permission denied` on `npm install -g`

npm could not write to the folder that holds global packages. It happens with Node from the nodejs.org installer, which puts that folder in `/usr/local`, owned by the system. It is not specific to Pirlo, and any global package fails the same way. Either skip the install and run the CLI with `npx -y @pirlo/cli`, or move global packages into your home folder once:

```bash
mkdir -p ~/.npm-global && npm config set prefix ~/.npm-global
echo 'export PATH="$HOME/.npm-global/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc
npm install -g @pirlo/cli
```

Node installed with Homebrew, Volta or nvm keeps global packages in your home folder already. Avoid `sudo npm install -g`: it works, but leaves root-owned files that break later installs.

## See also

- [Run a collection with pirlo run](/docs/guides/cli-runner/run/)
- [GitHub Actions](/docs/guides/cli-runner/ci/)
- [Connect an assistant](/docs/guides/mcp-server/connect/)
