---
next:
  text: 'Tools'
  link: '/modes/mcp/tools'
---

# MCP server

## Let your agent install it

Paste this into Claude Code, Codex or Grok Build. The agent adds the server and the [verification rule](/modes/mcp/agent-rules) for you, following [Setup (Agents)](/modes/mcp/setup-agents):

```text
Install the Satori MCP server by following https://docs.satori.ci/modes/mcp/setup-agents.md
```

## Use it from claude.ai (remote server)

Web clients such as claude.ai connect to the hosted server at `https://mcp.satori.ci/mcp` with a Satori API token. Nothing runs on your machine.

1. Create an API token in the [dashboard](https://dashboard.satori.ci/tokens), under **API tokens**. Give it the scopes for what Claude should do: every `read` scope to only look, and `write` on jobs, reports, findings, repositories and advisories to run playbooks, triage findings and open pull requests (`repos:write` opens the `.satori.yml` pull request). It expires after 90 days unless you choose otherwise, and can be limited to one organization.
2. In claude.ai, open **Settings → Connectors → Add custom connector** and enter `https://mcp.satori.ci/mcp`.
3. As the sign-in method choose **API key**, send it as `Authorization: Bearer`, paste the token and select **Add anyway**. claude.ai warns that the server uses OAuth: sign-in with OAuth is not available yet, so use the token.
4. Ask Claude to "use Satori: run whoami and list my repos".

The remote server has the same [tools](/modes/mcp/tools) as the local one except `run_local` and `recommend_playbook`, which need your machine. It does not switch organizations: it acts on your personal account, or on the organization the token is limited to.

claude.ai keeps the token; revoke it under **API tokens** in the dashboard. A connector shared with a whole workspace acts as the token's owner for everyone, so each person should add their own. Any other MCP client that takes a remote server with a header (Claude Desktop, ChatGPT and others) uses the same URL and `Authorization: Bearer <token>`.

## About the server

[`satori-mcp`](https://github.com/satorici/satori-mcp) is a local [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server over stdio. AI agents such as Claude Code, Codex, and Grok Build can use it to run playbooks, inspect executions, and read findings through your existing Satori credentials. It runs straight from GitHub with `npx` (Node.js 22 or later), so there is nothing to install:

```console
npx -y github:satorici/satori-mcp
```

Your agent reports "tests pass"; Satori shows you which tests it ran — every command, assertion and output — live in the web report:

![An AI agent says tests pass; the Satori report shows every test it ran](/mcp_visibility_loop.svg)

The server needs a Satori API token. Get one with `login`. It opens the [dashboard](https://dashboard.satori.ci), where you approve a token for this computer. The dashboard sends the token to `login`, which checks it and stores it in `~/.satori_credentials.yml`. You never copy the token:

```console
npx -y github:satorici/satori-mcp login
```

The token is named `MCP (<hostname>)` and expires after 90 days unless you choose otherwise when you approve it. Run `login` again to replace it. You can revoke it in the dashboard under **API tokens**.

The token can run and read jobs, reports, findings, advisories and SSH sessions, and change settings, saved parameters, secrets and organizations. It cannot create or revoke API tokens. Do that in the dashboard. A token created before settings and organizations had write access is refused there: run `login` again.

On a machine without a browser, create a token under **API tokens** and run `login --paste`. It asks for the token without showing it. You can also pipe the token on stdin.

You do not need the Satori CLI. If you use it, both share that file, so a token saved with `satori config token` works too. Add `--profile NAME` to `login` to save the token on another profile. `SATORI_TOKEN` and `SATORI_PROFILE` in the server's environment override the file (see [below](#ci-or-no-credentials-file)).

## Configure your agent

To set it up by hand instead, add the server to your agent's MCP config. The agent launches it itself — stdout is the protocol channel, so do not pipe or redirect it. The first start builds the package from GitHub (about 20 seconds); later starts use the npm cache.

::: warning Your agent may skip the Satori tests
Connecting the MCP server does not make the agent use it. Agents often fall back to a familiar shell command (`pytest`, `npm test`) and skip the Satori checks. If that happens, add a project rule that tells the agent to verify through Satori: see [Agent rules](/modes/mcp/agent-rules).
:::

### Claude Code

```console
claude mcp add --scope user satori -- npx -y github:satorici/satori-mcp
```

Or write a project `.mcp.json` (and commit it for the team):

```json
{
  "mcpServers": {
    "satori": { "command": "npx", "args": ["-y", "github:satorici/satori-mcp"] }
  }
}
```

Next: add the [Claude Code rule](/modes/mcp/agent-rules#claude-code) so the agent does not skip the Satori tests.

### Codex

```console
codex mcp add satori -- npx -y github:satorici/satori-mcp
```

Or add to `~/.codex/config.toml` (or a trusted project's `.codex/config.toml`):

```toml
[mcp_servers.satori]
command = "npx"
args = ["-y", "github:satorici/satori-mcp"]
```

Next: add the [Codex rule](/modes/mcp/agent-rules#codex) so the agent does not skip the Satori tests.

### Grok Build (formerly Cursor)

In `.cursor/mcp.json` or global MCP settings:

```json
{
  "mcpServers": {
    "satori": { "command": "npx", "args": ["-y", "github:satorici/satori-mcp"] }
  }
}
```

Next: add the [Grok Build rule](/modes/mcp/agent-rules#grok-build-formerly-cursor) so the agent does not skip the Satori tests.

### CI or no credentials file

In CI, or on machines where you cannot run `login`, pass the token in the agent's `env` block.
Grok Build, Claude Code (`.mcp.json`), and similar JSON configs:

```json
{
  "mcpServers": {
    "satori": {
      "command": "npx",
      "args": ["-y", "github:satorici/satori-mcp"],
      "env": {
        "SATORI_TOKEN": "YOUR_TOKEN"
      }
    }
  }
}
```

Codex (`~/.codex/config.toml` or a trusted project's `.codex/config.toml`):

```toml
[mcp_servers.satori]
command = "npx"
args = ["-y", "github:satorici/satori-mcp"]

[mcp_servers.satori.env]
SATORI_TOKEN = "YOUR_TOKEN"
```

### Versions and updates

`npx` caches git installs, so a config keeps running the version it first downloaded. Pin a release or commit with `github:satorici/satori-mcp#<tag-or-sha>`, and to pick up the latest `main` clear the cache (`npm cache clean --force`).
