# Notifications

Personal notification defaults are configured with `satori-v2 settings` (or the web [dashboard](https://www.satori.ci/dashboard/) Settings page). The same command also manages GitHub PAT and AI credentials — see [Other settings](#other-settings). Playbook `settings.notify`, `satori-v2 run --notify`, and `satori-v2 search --notify` send to Slack, email, Discord, and Telegram. The older playbook keys `log` / `logOnFail` / `logOnPass` are not used by v2 — migrate to `settings.notify`.

Our flexible notification system ensures that your team stays informed about the status of your projects in real-time. We offer integration with multiple communication platforms, including:

- [Slack](#slack)
- [Discord](#discord)
- [Email](#email)
- [Telegram](#telegram)
- [Webhooks](#webhooks), for other systems: agents, automation tools and your own services
- [Datadog](#datadog)

You can define the specific conditions under which you wish to receive updates—whether on test failures, successes, or both.

## User notification defaults

Store personal defaults with `satori-v2 settings` (backed by `GET` / `PATCH /settings` under `notify`):

| Key | Purpose |
| --- | --- |
| `default` | Preferred platform: `slack`, `email`, `discord`, or `telegram` |
| `slack_workspace` | Slack team ID (`T…`) |
| `slack_channel` | Channel ID or `#name` |
| `email` | Address |
| `discord` | Channel ID |
| `telegram` | Chat ID |

When a notify rule’s `to` is incomplete — bare `slack` / `email` / `discord` / `telegram` / `default`, empty `scheme://`, or a Slack URI missing workspace and/or channel — the server fills those values from the job owner’s defaults (finish and issue-status notify) or the authenticated caller’s defaults (`search --notify`). Full URIs are left unchanged. Destinations that still cannot be completed are skipped.

## Notification settings

You can configure notifications using either the web interface or the CLI.

### Via CLI

Use [`satori-v2 settings`](#satori-v2-settings) described below.

### Via Web 

You can also set up notifications using the web interface by completing the necessary fields in the Notifications section of the Satori web [dashboard.](https://www.satori.ci/dashboard/)

1. Log in to the Satori web dashboard.
2. Navigate to the Settings section.
3. Fill in the required fields for your notification preferences (e.g., email, Slack, Discord, etc.).
4. Save your settings to activate notifications for your project.

![Settings:](img/dashboard_1.png)

## `satori-v2 settings`

Manage personal account settings: GitHub PAT, AI provider/credentials, and notification defaults (Slack, email, Discord, Telegram). There is no interactive menu and no Datadog keys.

### List all settings

```sh
satori-v2 settings
```

Prints three tables (`github`, `ai`, `notify`). Secrets (`github`, `ai.anthropic`, …) show `configured` or `(not set)`, never the raw value.

### View one key

```sh
satori-v2 settings default
satori-v2 settings email
satori-v2 settings github
satori-v2 settings ai.provider
satori-v2 settings KEY
```

**Notify keys:** `default`, `email`, `slack_workspace`, `slack_channel`, `discord`, `telegram`

**Other keys:** `name`, `github`, `ai.provider`, `ai.model_id`, `ai.anthropic`, `ai.openai`, `ai.openrouter`, `ai.playbooks.model`, `ai.playbooks.provider`, `ai.playbooks.budget`, `fix_prs`

### Set a notify value

```sh
satori-v2 settings default slack
satori-v2 settings email user@example.com
satori-v2 settings slack_workspace T1234567
satori-v2 settings slack_channel C1234567
satori-v2 settings discord 1234567890
satori-v2 settings telegram -1234567890
```

`default` must be one of `slack`, `email`, `discord`, or `telegram`. Empty values are rejected; use `--clear` to remove a setting.

### Clear a value

```sh
satori-v2 settings email --clear
satori-v2 settings default --clear
```

### Other settings

```sh
# GitHub PAT (also: satori-v2 config pat TOKEN)
satori-v2 settings github ghp_...
satori-v2 settings github --clear

# AI credentials and selection
satori-v2 settings ai.anthropic sk-ant-...
satori-v2 settings ai.openai sk-...
satori-v2 settings connect openrouter        # OAuth in your browser; --no-browser only prints the link
satori-v2 settings ai.provider anthropic
satori-v2 settings ai.model_id claude-sonnet-4-5
satori-v2 settings ai.provider --clear
satori-v2 settings ai.anthropic --clear
satori-v2 settings clear ai.openrouter       # disconnect OpenRouter

# AI in official playbooks (JSSpector AI): model, pinned provider, USD per execution
satori-v2 settings ai.playbooks.model anthropic/claude-sonnet-5.5
satori-v2 settings ai.playbooks.provider anthropic
satori-v2 settings ai.playbooks.budget 5
satori-v2 settings clear ai.playbooks.budget  # back to 10
```

OpenRouter connects with OAuth only: `satori-v2 settings ai.openrouter KEY` is refused. `settings connect openrouter` opens OpenRouter's sign-in, waits up to five minutes while the dashboard finishes the connection, then shows the key's limit and usage. See [AI providers](ai-providers.md) for the key's limit, the budget per execution and how official playbooks use them.

The models you can select are the ones the provider itself lists: for Anthropic and OpenAI, the models your stored API key can use, so store the key first; for OpenRouter, its public list. A model outside that list is rejected. Setting `ai.provider` picks a default model from that list when the current model is not valid for that provider. Clear `ai.model_id` by clearing `ai.provider` instead.

```sh
# Profile name and automatic fix pull requests
satori-v2 settings name "Ada Lovelace"
satori-v2 settings fix_prs true
satori-v2 settings fix_prs --clear
```

`fix_prs` is `true` or `false`; see [Automatic fix pull requests](issues.md#automatic-fix-pull-requests).

## Saved parameters and secrets

Save parameters and secrets once to apply them to every job you create (`run`, `scan`, monitors).

```sh
satori-v2 parameters set HOST example.com
satori-v2 parameters set PORTS 80 443     # several values, like -d PORTS=80 -d PORTS=443
satori-v2 parameters list
satori-v2 parameters unset HOST

satori-v2 secrets set API_TOKEN           # prompts for the value without echoing it
echo "$API_TOKEN" | satori-v2 secrets set API_TOKEN
satori-v2 secrets list                    # names only, values are never shown
satori-v2 secrets unset API_TOKEN

# Values for one repository, over yours
satori-v2 parameters set HOST staging.example.com --repo acme/app
satori-v2 secrets set API_TOKEN --repo acme/app
satori-v2 secrets list --repo acme/app
```

- **Precedence:** yours < the repository's < the job's. A value passed with the job wins, so `-d HOST=other` replaces any saved `HOST`. A secret sent with a job request replaces the saved secret with the same name. When a name is both a saved parameter and a secret, the secret wins.
- **Repository values** (`--repo owner/repo`) apply to runs and scans of that repository. A wildcard scan (`satori-v2 scan acme/*`) gives each repository's execution its own values. Values can only be saved for a single `owner/repo`, never for a wildcard. Monitors only get your own values.
- **Parameters** work like `-d`: playbooks read them as `${{HOST}}`. They are stored with the job and shown in its details, so don't use them for secrets. `local` runs also get them, including the repository's when the run has one (`--repo`, or the git `origin` of the directory it runs in).
- **Secrets** are playbook inputs too: `${{API_TOKEN}}` gets the secret, like `-d API_TOKEN=...` would, so a playbook works the same whether you pass the value or save it. The value is filled in only when the command runs: it's never stored with the job and it's replaced by `[REDACTED]` in the output. Secrets are not environment variables. `local` runs don't get them, so pass them with `-d` there.
- Secrets are encrypted at rest. A job can hold about 15 secrets in total, saved ones included; past that, the job is rejected with "Secrets are too large". In a wildcard scan, a repository whose secrets don't fit is skipped with that reason.
- Saved values are copied when the job is created. Changes don't reach monitors that are already running: recreate the monitor to pick them up.

## Playbook Settings

Define when and where to notify with a `settings.notify` list. Each rule has:

| Field | Required | Description |
| --- | --- | --- |
| `result` | no | `fail` or `pass` — when the rule applies. Omitted matches both. |
| `to` | yes | Destination URI (see below) |
| `severity` | no | List of named levels. On fail, the rule matches if **any** listed level appears in the execution report. Ignored when the run passed. |
| `watch` | no | When the rule fires: `finish` (the execution finished) and/or `issue-status` (an issue changed status). Without `watch`, the rule fires on finish only. See [Watching issue status](#watching-issue-status). |

Named severities (case-insensitive): `info`, `low`, `medium`, `high`, `critical`, `blocker`.

### Destination URIs

| Scheme | Format | Notes |
| --- | --- | --- |
| Slack | `slack://WORKSPACE:CHANNEL` or `slack://WORKSPACE/CHANNEL` | Channel may be a Slack channel ID (`C…`) or `#name`. Invite `@SatoriCIBot` to the channel. **Sending is supported.** |
| Email | `email://user@example.com` | Sent from `info@satori.ci` via Satori's Gmail integration. **Sending is supported.** |
| Discord | `discord://CHANNEL_ID` or `discord://GUILD/CHANNEL_ID` | Channel ID from Discord Developer Mode. Invite the Satori bot to the server/channel (see [Discord](#discord)). **Sending is supported.** |
| Telegram | `telegram://CHAT_ID` or `telegram://bot:chat` | Chat/channel ID (often negative, e.g. `-15050500050`). Invite `@satori_ci_bot` (see [Telegram](#telegram)). **Sending is supported.** |
| Webhook | `webhook://NAME` | `NAME` is a webhook saved with `satori-v2 webhook add` (see [Webhooks](#webhooks)). The rule holds no URL and no key. Not available in `search --notify`. |
| Short form | `slack`, `email`, `discord`, `telegram`, `default`, or empty `scheme://` | Expanded from the user's `PATCH /settings` `notify` defaults at send time. |

Multiple rules are allowed. Matching Slack, email, Discord, Telegram and webhook destinations are notified at the end of each finished execution (and on issue-status events when `watch` includes `issue-status`). Messages include pass/fail, fail counts, severity summary, and links to the job and report on `https://dashboard.satori.ci`.

### Example

```yml
settings:
  notify:
    - result: fail
      severity: [high, critical, blocker]
      to: slack://T00000000:C00000000
    - result: fail
      severity: [high, critical, blocker]
      to: email://security@example.com
    - result: fail
      severity: [high, critical, blocker]
      to: discord://123456789012345678
    - result: fail
      severity: [high, critical, blocker]
      to: telegram://-15050500050
    - result: pass
      to: slack://T00000000:C11111111
```

Use saved user defaults (no workspace/channel in the playbook):

```yml
settings:
  notify:
    - result: fail
      to: slack
```

Notify on any failure (no severity filter):

```yml
settings:
  notify:
    - result: fail
      to: slack://T00000000:C00000000
```

Notify on finish regardless of pass or fail:

```yml
settings:
  notify:
    - to: slack://T00000000:C00000000
```

### Watching issue status

`watch` lists the events that fire a rule:

| `watch` | Sent when |
| --- | --- |
| omitted | the execution finishes |
| `[finish]` | the execution finishes |
| `[issue-status]` | an issue is marked True Positive / TP (not on finish) |
| `[issue-status, finish]` | both |

An `issue-status` event happens when an issue (finding) of the execution is marked True Positive (`TP`), for example after `satori-v2 issue <id> status TP` or `satori-v2 issue <id> verify`. Other status changes (FP, investigating, etc.) do not notify. For these events:

- `result` is checked against the execution the issue belongs to.
- `severity` is checked against the **issue's** severity, not the report totals. An issue without a severity does not match a rule that sets `severity`.
- To avoid repeated messages on every run, the new status is compared with the last triaged status (anything but `OPEN`) of the same issue in an earlier execution of the same repository and playbook. If it's the same, nothing is sent.

```yml
settings:
  notify:
    - watch: [issue-status]
      result: fail
      severity: [blocker, critical, high]
      to: slack://T00000000:C00000000
    - watch: [issue-status]
      result: fail
      severity: [blocker, critical, high]
      to: email://security@example.com
    - watch: [issue-status]
      result: fail
      severity: [blocker, critical, high]
      to: discord://123456789012345678
    - watch: [issue-status]
      result: fail
      severity: [blocker, critical, high]
      to: telegram://-15050500050
```

The message includes the issue title, the old and new status, the severity, the repository and a link to the report.

### CLI override: `--notify`

On `satori-v2 run`, `--notify` is repeatable. When present, the CLI rules **replace** playbook `settings.notify` for that run (they do not merge).

```sh
satori-v2 run ./ \
  --notify 'severity=blocker,critical,high,result=fail,to=slack://T00000000:C00000000' \
  --notify 'result=pass,to=slack://T00000000:C11111111' \
  --notify 'result=fail,to=email://security@example.com' \
  --notify 'result=fail,to=discord://123456789012345678' \
  --notify 'result=fail,to=telegram://-15050500050'
```

Each value is a comma-separated `key=value` string:

- Required: `to=<uri>`
- Optional: `result=pass|fail` (omitted matches both)
- Optional: `severity=blocker,critical,high` (comma-separated levels until the next key)
- Optional: `watch=issue-status,finish` (either or both; defaults to finish only, see [Watching issue status](#watching-issue-status))
- `status=…` is accepted but ignored

Notify only when a blocker, critical or high issue is marked True Positive:

```sh
satori-v2 run ./ \
  --notify 'watch=issue-status,severity=blocker,critical,high,result=fail,to=slack://T00000000:C00000000'
```

`--notify` is not sent for a repository run (`--repo`, or an `owner/repo` source) or when the playbook creates a monitor. In those cases the command fails with a usage error before creating anything.

See also [Run command options](modes/run.md#execution-environment).

### Search: `--notify`

On `satori-v2 search`, `--notify` is repeatable and takes a bare Slack, email, Discord, or Telegram URI (`slack://workspace:channel`, `email://user@example.com`, `discord://CHANNEL_ID`, or `telegram://CHAT_ID`), or one of the keywords `slack`, `email`, `discord`, `telegram` and `default` to use your [saved defaults](#satori-v2-settings). It is **not** a job rule: the API sends the **current page** of search results as a monospace table (Id, Playbook source, Status, Result, Created at), and still prints the table in the terminal.

```sh
satori-v2 search --playbook satori://code/python/pyspector.yml \
  --notify slack://T00000000:C00000000 \
  --notify email://security@example.com \
  --notify discord://123456789012345678 \
  --notify telegram://-15050500050
```

- Requires an authenticated session (anonymous search cannot notify)
- Empty result pages are not sent
- Invalid URIs fail the request with an error; delivery failures are best-effort and do not hide the listing
- Does not apply to `--download`, `--reports`, `--stop`, or `--delete`

See also [Search](modes/executions.md#search).

### Legacy keys

`log`, `logOnFail`, and `logOnPass` (channel type names without URIs) are **not** applied by CLI v2. Prefer `settings.notify` with explicit `to` URIs.

## Configuring Notifications

### Email

To set up email notifications, use this command:

```sh
satori-v2 settings email your@email.com
```

### Slack

To set up Slack notifications in Satori, follow these steps to retrieve your workspace and channel IDs:

Steps to Retrieve Workspace and Channel ID:

1. Open the web version of Slack and navigate to the channel you're interested in.
2. In your browser’s URL bar, you’ll see a URL like this: https://app.slack.com/client/T00000000/C00000000. The part after '/client/' is split into two segments.
3. In the Satori CI dashboard, go to Settings.
4. Enter the first segment of the URL (e.g., T00000000) in the workspace ID field.
5. Insert the Channel ID (e.g., C00000000) in the default channel field to receive notifications.
6. Select Add Satori to Workspace and follow the instructions on the Slack website to add the bot.
7. In Slack, invite the bot to the channel by typing `/invite @SatoriCIBot.`

Or via the CLI command: 

```sh
satori-v2 settings slack_workspace TXXXXXXXXXX
satori-v2 settings slack_channel CXXXXXXXXXX
```

### Discord

To set up Discord notifications in Satori, you first need to obtain the Channel ID. Follow these steps:

**Enabling Developer Mode:**
1. Open your Discord settings by clicking the gear icon in the bottom left corner, next to your username and avatar.
2. In the settings menu, select Appearance under the App Settings category.
3. Scroll down to the Advanced section and toggle on Developer Mode.

**Obtaining the Channel ID:**
1. Right-click the desired channel name in Discord.
2. Select Copy ID from the dropdown menu. The Channel ID is now copied to your clipboard.
*Note: This method can be used to obtain IDs for text channels, voice channels, categories, and individual messages.*

Once you have the Channel ID, use it in playbook `settings.notify` (or `satori-v2 run --notify`) as `discord://CHANNEL_ID`. Invite the Satori Discord bot to your server first:

https://discord.com/api/oauth2/authorize?client_id=1038196776752128131&permissions=2048&scope=bot

You can also configure a default channel in Satori Web or with the following command:

```sh
satori-v2 settings discord CHANNEL_ID
```

### Telegram

To set up Telegram notifications with Satori, follow these steps:

1. Create a Telegram Channel: ensure you have a Telegram channel and invite the `@satori_ci_bot` to it.
![Telegram Bot](img/notif_telegram_1.png)

2. Obtain the Channel ID: access your channel via the web at Telegram Web. The Channel ID is the number that appears after the # in the URL (e.g., -15050500050).
Once you have the Channel ID, use it in playbook `settings.notify` (or `satori-v2 run --notify`) as `telegram://CHAT_ID` (include the leading minus for channels). Invite `@satori_ci_bot` to the channel first.
![Telegram Channel ID](img/notif_telegram_2.png)

You can also configure a default channel:

```sh
satori-v2 settings telegram CHANNEL_ID
```

### Webhooks

A webhook sends a JSON event to a URL of yours when a rule matches, so that another system can react: an agent, an automation tool such as n8n, or your own service. You save the webhook once, with the headers its receiver asks for, and rules refer to it by name.

```sh
satori-v2 webhook add grok https://example.com/hooks/satori \
  --header 'Authorization: Bearer KEY'
```

```yml
settings:
  notify:
    - result: fail
      severity: [high, critical]
      to: webhook://grok
```

The playbook only has the name, so it can be committed. The URL and the headers stay in your account, and header values can't be read back.

| Command | Description |
| --- | --- |
| `satori-v2 webhook list` | List the saved webhooks (header names only) |
| `satori-v2 webhook add NAME URL` | Save a webhook, or replace everything but its signing secret |
| `satori-v2 webhook test NAME` | Send a `webhook.test` event now and print what the receiver answered |
| `satori-v2 webhook rotate NAME` | Replace the signing secret and print the new one |
| `satori-v2 webhook remove NAME` | Delete a webhook |

All of them accept `--json`. `webhook test` exits with 1 when the event was not accepted.

Options of `webhook add`:

| Option | Description |
| --- | --- |
| `--header 'NAME: VALUE'` | Header sent with every delivery (repeatable, up to 10). With only `--header NAME` the CLI asks for the value without echoing it, which keeps it out of the shell history. |
| `--wrap FIELD` | Send `{"FIELD": "<the event as a JSON string>"}` instead of the event, for a receiver that only takes one field. The signature covers what is sent. |
| `--include findings` | Add the findings to `execution.finished` (see below). |

`NAME` is 1 to 63 lowercase letters, digits, `-` and `_`. The URL must be `https`, without credentials in it, and point to a public address. An account has up to 20 webhooks.

Webhooks belong to the account you act on. In an [organization](organizations.md) every member sees them, tests them and uses them in rules, and only an `OWNER` or `ADMIN` adds, replaces, rotates or removes them. A rule uses the webhooks of the account its job runs in, and a rule that names a webhook that doesn't exist there is skipped.

#### Events

Every delivery is a `POST` with this body, and the event type in the `X-Satori-Event` header as well:

```json
{
  "type": "execution.finished",
  "timestamp": "2026-12-02T14:00:00Z",
  "data": { "summary": "Execution failed on owner/repo: 3 fails (1 critical, 2 high)" }
}
```

`data.summary` is one line that a person or a model can read as is. New fields may be added to `data` over time.

| Type | Sent when |
| --- | --- |
| `execution.finished` | An execution finished and the rule matches |
| `issue.status_changed` | An issue became a True Positive (`TP`) and the rule has `watch: [issue-status]` (see [Watching issue status](#watching-issue-status)) |
| `webhook.test` | You ran `satori-v2 webhook test NAME` |

`execution.finished`:

```json
{
  "summary": "Execution failed on owner/repo: 3 fails (1 critical, 2 high)",
  "execution": { "id": "V1StGXR8Z5jdHi6BmyT2k", "url": "https://dashboard.satori.ci/reports/V1StGXR8Z5jdHi6BmyT2k" },
  "job": { "id": "Xk3pR9sT2vWq7LmN4bH8j", "type": "RUN", "url": "https://dashboard.satori.ci/jobs/Xk3pR9sT2vWq7LmN4bH8j" },
  "repository": "owner/repo",
  "result": "fail",
  "fails": 3,
  "severities": { "critical": 1, "high": 2 }
}
```

`repository` is `null` when the execution ran on none. `job.type` is `RUN`, `SCAN`, `MONITOR` or `GITHUB`. With `--include findings` there are two more fields: `findings`, the first 100 by severity, and `findings_total`:

```json
{
  "findings_total": 2,
  "findings": [
    { "title": "sql-injection", "severity": "critical", "path": "app/db.py", "start_line": 12, "end_line": 14, "message": "User input reaches the query" },
    { "title": "login", "severity": "high", "path": null, "start_line": null, "end_line": null, "message": "1 failed assert(s)" }
  ]
}
```

Without it the event has no findings: the receiver gets the report with the execution `id`, for example through the [MCP server](modes/mcp.md).

`issue.status_changed`:

```json
{
  "summary": "Issue status changed: sql-injection OPEN → TP on owner/repo",
  "issue": { "id": "Qw7LmN4bH8jXk3pR9sT2v", "title": "sql-injection", "severity": "high", "source": "TOOL", "fingerprint": "9f2c..." },
  "old_status": "OPEN",
  "new_status": "TP",
  "execution": { "id": "V1StGXR8Z5jdHi6BmyT2k", "url": "https://dashboard.satori.ci/reports/V1StGXR8Z5jdHi6BmyT2k" },
  "repository": "owner/repo"
}
```

`webhook.test` has `summary` and `webhook`, the name.

#### Verifying the signature

`webhook add` prints a signing secret (`whsec_...`) once, when the webhook is created. Every delivery is signed with it following [Standard Webhooks](https://www.standardwebhooks.com), in three headers:

| Header | Value |
| --- | --- |
| `webhook-id` | ID of the message, the same when a delivery is retried |
| `webhook-timestamp` | Seconds since the epoch when it was sent |
| `webhook-signature` | `v1,` and the base64 HMAC-SHA256 of `{webhook-id}.{webhook-timestamp}.{body}` |

The key of the HMAC is the secret without `whsec_`, base64-decoded. Verify against the body exactly as received, before parsing it. The Standard Webhooks libraries do all of it:

```python
from standardwebhooks import Webhook

event = Webhook("whsec_...").verify(request_body, request_headers)  # raises if invalid
```

A receiver that can't verify signatures ignores these headers and relies on the header you saved, such as `Authorization`. If the secret leaks, `satori-v2 webhook rotate NAME` replaces it at once.

#### Delivery

- A `2xx` answer means the event was accepted. Redirects are not followed.
- The receiver has 8 seconds to answer. After a connection error, a `429` or a `5xx`, the delivery is retried once; any other answer is final.
- Events are not queued or replayed: an event that was not accepted is lost.
- Your headers are sent as saved. `Host`, `Content-Type`, `Content-Length`, `Transfer-Encoding`, `Connection`, `X-Satori-Event` and `webhook-*` are set by Satori and can't be saved.

#### Examples

An agent that takes a bearer key and any JSON, such as a Grok Bot routine with a webhook trigger:

```sh
satori-v2 webhook add grok ROUTINE-URL --header 'Authorization: Bearer KEY'
```

n8n, with a Webhook node that uses header authentication:

```sh
satori-v2 webhook add n8n https://n8n.example.com/webhook/satori --header 'X-Api-Key: KEY'
```

A Claude Code scheduled task with an API trigger. It only reads the `text` field, as plain text, hence `--wrap text`:

```sh
satori-v2 webhook add claude https://api.anthropic.com/v1/claude_code/routines/TRIGGER-ID/fire \
  --header Authorization \
  --header 'anthropic-beta: experimental-cc-routine-2026-04-01' \
  --header 'anthropic-version: 2023-06-01' \
  --wrap text
```

Agents usually limit how many runs a webhook starts per hour, so point them at rules with `result: fail` and a `severity`, not at every execution.

### Datadog

Datadog delivery is handled by the platform notification service. User notification defaults (`satori-v2 settings` / `PATCH /settings` `notify`) and playbook `settings.notify` rules do **not** currently support Datadog destinations — configure Slack, email, Discord, or Telegram instead.

## Report notifications

To receive a copy of your test report in PDF format along with your notifications, you can specify this in your **Playbook Settings**.

```yml
settings:
  notify:
    - result: fail
      to: slack://T00000000:C00000000
  report: pdf
```

If you wish to prevent the generation of any reports, you can set the report option to false. This will ensure that all generated outputs are deleted:

```yml
settings:
  notify:
    - result: fail
      to: slack://T00000000:C00000000
  report: false
```
