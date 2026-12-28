package main

import (
	"fmt"
	"io"
	"os"

	"github.com/hairift/Pirlo/apps/desktop/internal/api"
)

const usage = `Pirlo command-line tools

Usage:
  pirlo run [workspace] [flags]   Run a workspace's requests and test scripts
  pirlo load list|export|run     Manage and run collection load tests with k6
  pirlo proxy [flags]             Capture HTTP traffic and HTTPS for selected hosts
  pirlo proxy ca [--pem]          Show the capture certificate authority
  pirlo docs build [collection]   Build a static documentation site from a collection
  pirlo openapi check [collection] Check a synced collection's OpenAPI spec for drift
  pirlo mcp [workspace] [flags]   Serve a workspace to AI agents over MCP
  pirlo mcp install [client...]   Add Pirlo to Claude Code, Cursor, Codex and other AI clients
  pirlo version                   Print the version

Run "pirlo run --help", "pirlo load --help" or "pirlo mcp --help" for the flags.
The desktop app and the docs are at https://github.com/hairift/Pirlo
`

func main() {
	os.Exit(run(os.Args[1:], os.Stdout, os.Stderr))
}

func run(args []string, stdout, stderr io.Writer) int {
	if len(args) == 0 {
		fmt.Fprint(stderr, usage)
		return 2
	}
	switch args[0] {
	case "run":
		return api.RunCLI(args[1:])
	case "load":
		return api.RunLoadCLI(args[1:], stdout, stderr)
	case "proxy":
		return api.RunProxyCLI(args[1:], stdout, stderr)
	case "docs":
		return api.RunDocsCLI(args[1:], stdout, stderr)
	case "openapi":
		return api.RunOpenAPICLI(args[1:], stdout, stderr)
	case "mcp":
		return api.RunMCPServer(args[1:])
	case "version", "--version", "-version", "-v":
		fmt.Fprintln(stdout, api.VersionLine())
		return 0
	case "diagnostics", "--diagnostics":
		fmt.Fprint(stdout, api.DiagnosticsReport())
		return 0
	case "help", "--help", "-help", "-h":
		fmt.Fprint(stdout, usage)
		return 0
	default:
		fmt.Fprintf(stderr, "pirlo: unknown command %q\n\n%s", args[0], usage)
		return 2
	}
}
