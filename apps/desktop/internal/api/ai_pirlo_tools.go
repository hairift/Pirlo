package api

import (
	"strings"

	"github.com/hairift/Pirlo/apps/desktop/internal/model"
)

type aiRequestPirloTools struct {
	*agentToolBridge
}

func newAiRequestPirloTools(opts mcpServerOptions, sessionID string) aiRequestPirloTools {
	opts.readOnly = true
	opts.loadAppSecrets = true
	bridge := newAgentToolBridge(opts, sessionID, nil)
	bridge.server.client = model.AiRequestClientName
	return aiRequestPirloTools{agentToolBridge: bridge}
}

func (a *App) aiRequestPirloTools(req model.AiRequest) aiRequestPirloTools {
	tools := newAiRequestPirloTools(mcpServerOptions{workspace: fileWorkspaceStorePath(), env: strings.TrimSpace(req.PirloEnvironment)}, req.HTTP.RequestID)
	if a.mock != nil {
		tools.server.executionApp = a
	}
	if a.cookieJars != nil {
		tools.server.jars = a.cookieJars
	}
	return tools
}

func (t aiRequestPirloTools) tools() []aiTool {
	all := t.agentToolBridge.tools()
	out := all[:0:0]
	for _, tool := range all {
		if tool.Original == agentPlanTool || tool.Original == agentNotesTool {
			continue
		}
		out = append(out, tool)
	}
	return out
}
