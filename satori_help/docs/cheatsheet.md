# Satori CI CLI Cheatsheet

Commands marked *(on development)* are not available yet in CLI v2. Their v1 syntax is kept here for reference.

## Install, Update and Configure

| Command | Description |
| --- | --- |
| `pip install git+https://github.com/satorici/cli-v2` | Install the latest version. The console script is named `satori-v2` so it can coexist with the v1 `satori` CLI |
| `satori-v2 install` | Guided onboarding: opens browser, saves token, installs CLI v2 *(on development)* |
| `satori-v2 update` | Update to the latest version (reinstalls from git with pip; adds `--break-system-packages` on externally-managed Pythons) |
| `satori-v2 config` | Show the current configuration (the token is masked) |
| `satori-v2 config KEY` | Show one configuration value |
| `satori-v2 config token "USERTOKEN"` | Configure your user token as your default profile |
| `satori-v2 config token "TOKEN" --profile NAME` | Configure a token on a separate profile |
| `satori-v2 config pat "GITHUB_PAT"` | Set your GitHub personal access token (alias of `satori-v2 settings github`) |
| `satori-v2 config organization ORG` | Act on the organization ORG (ID or name) by default in this profile. See [Organizations](/organizations.md) |
| `satori-v2 config organization none` | Act on your own account again (`personal` works too) |
| `satori-v2 whoami` | Show the active profile, your name and email, the selected organization (name and ID) and whether a GitHub PAT is configured |
| `npx -y github:satorici/satori-mcp` | Run the Satori MCP server over stdio for AI agents (Cursor, Claude Code, Codex). See [MCP Setup](/modes/mcp/setup.md) |
| `satori-v2 width` | Show console width configuration for current profile *(on development)* |

## Global options & environment

| Option / Variable | Description |
| --- | --- |
| `--json` | Print the raw JSON response (available on the root and most commands) |
| `--format {json\|md}` | Set the output format on the root command, `report ID output`, `output` and `execution output` |
| `--debug` | Enable debug logging (root command only: `satori-v2 --debug COMMAND ...`) |
| `--page N` | Page number on list commands (default: 1) |
| `-q N, --quantity N` (aliases `-l`, `--limit`) | Number of results per page on list commands (default: 10) |
| `--public` | List public items instead of yours on the root, `jobs`, `reports`, `monitors` and `scans` |
| `--profile PROFILE` | Select the credentials profile. Valid on `satori-v2 config`, `organization ORG-ID use` and `organizations personal`; elsewhere use `SATORI_PROFILE` |
| `~/.satori_credentials.yml` | Credentials file, one section per profile (`default`, ...) |
| `SATORI_TOKEN` | Token read directly from the environment (overrides the credentials file) |
| `SATORI_PROFILE` | Profile to use (overrides `--profile`) |
| `SATORI_ENDPOINT` | API endpoint (default: `https://api-v2.satori.ci`) |
| `SATORI_DASHBOARD_URL` | Base URL of the dashboard links the CLI prints, such as report and advisory links (default: `https://dashboard.satori.ci`) |
| `SATORI_PLAYBOOKS_ENDPOINT` | Endpoint of the public playbooks catalog used by `playbooks` and `playbook satori://...` (default: the Satori catalog) |
| `--org ORG` | Act on the organization ORG (ID or name) for this command only. Goes at the end of any command: `satori-v2 run ./ --org 7` |
| `SATORI_ORGANIZATION` | Organization ID to act on (overrides the one saved in the profile) |

## Run in the cloud

| Command | Description |
| --- | --- |
| `satori-v2 run ./` | Upload the current dir and run the playbook .satori.yml |
| `satori-v2 run playbook.yml` | Upload the playbook and run it |
| `satori-v2 run ./ --playbook="satori://..."` | Upload the current dir and run the specified playbook |
| `satori-v2 run semgrep` | Alias: run `satori://code/semgrep.yml` on the current dir |
| `satori-v2 run pyspector` | Alias: run `satori://code/python/pyspector_v2.yml` on the current dir |
| `satori-v2 run PLAYBOOK --repo GitHubUser/Repo` | Run the playbook on the latest commit of a GitHub repository (creates a 1-commit scan) |
| `satori-v2 run GitHubUser/Repo` | Run the repository's own `.satori.yml` on its latest commit (same as `satori-v2 run --repo GitHubUser/Repo`) |

## Run locally

| Command | Description |
| --- | --- |
| `satori-v2 local ./` | Execute the playbook .satori.yml locally (linked to the GitHub repo of the directory's git `origin`) |
| `satori-v2 local playbook.yml` | Execute the playbook locally |
| `satori-v2 local ./ --playbook="satori://..."` | Execute the specified playbook locally |
| `satori-v2 local PLAYBOOK --repo GitHubUser/Repo` | Clone the repo and run the playbook locally against it |

## Local execution parameters

| Parameter | Description |
| --- | --- |
| `-s, --sync` | Show summary when execution completes |
| `--report` | Display test assertions and results |
| `--issues` | After the run, list issues for the execution |
| `--verify` | After the run, verify every finding with Claude Code (TP/FP; requires `--repo`) |
| `--min-severity LEVEL` | With `--verify`, only verify findings at or above this severity (`Blocker`, `Critical`, `High`, `Medium`, `Low`, `Info`) |
| `--repo GitHubUser/Repo` | Clone the GitHub repository and run the playbook against that checkout. Without it, the run is linked to the working directory's git `origin` repository, with no clone |
| `-o, --output` | Display command output |
| `-p, --playbook` | Playbook to execute instead of the source's `.satori.yml` |
| `-d, --data KEY=VALUE` | Provide values for the playbook variables (repeatable) |
| `--split KEY=DELIMITER` | Split the value of `KEY` into several values using `DELIMITER` (repeatable) |
| `-df, --data-file KEY=PATH` | Load variable values from a file (repeatable) |
| `--run` | Run specific tests only (repeatable) |
| `--timeout` | Execution timeout in seconds |
| `--visibility` | Set report visibility (public/private/unlisted) |
| `-t, --tag KEY VALUE` | Tag the execution (repeatable) |
| `--test` | Filter specific test output (repeatable) *(on development)* |
| `--name` | Name for this run *(on development)* |
| `--format` | Output format (plain or md) *(on development)* |
| `--redacted` | Mark parameters as redacted (repeatable) *(on development)* |
| `--save-report` | Save report to file (true/false or path) *(on development)* |
| `--save-output` | Save command output to file (true/false or path) *(on development)* |

## Run using these parameters

| Parameter | Description |
| --- | --- |
| `-s, --sync` | Show the result |
| `--report` | Show the report |
| `--issues` | After the run, list issues for the execution (only when `--count` is 1) |
| `--verify` | After the run, verify every finding with Claude Code (TP/FP; requires `--repo` / scan) |
| `--min-severity LEVEL` | With `--verify`, only verify findings at or above this severity (`Blocker`, `Critical`, `High`, `Medium`, `Low`, `Info`) |
| `-o, --output` | Show the output |
| `--live-output` | Stream the output while the execution is running |
| `--stdout` | Show only the raw stdout of the execution |
| `--stderr` | Show only the raw stderr of the execution |
| `-f, --files` | Download the files created if the setting files was set to True |
| `--save-files` | Keep the files created by the execution without downloading them |
| `-p, --playbook` | Playbook to execute instead of the source's `.satori.yml` |
| `-d, --data KEY=VALUE` | Provide values for the playbook variables (repeatable) |
| `--split KEY=DELIMITER` | Split the value of `KEY` into several values using `DELIMITER` (repeatable) |
| `-df, --data-file KEY=PATH` | Load variable values from a file (repeatable) |
| `-e, --env KEY VALUE` | Set an environment variable in the container (repeatable) |
| `-t, --tag KEY VALUE` | Tag the run (repeatable) |
| `--visibility` | Set the visibility dynamically (public/private/unlisted) |
| `--timeout` | Change the timeout dynamically (in seconds) |
| `--expire` | Expiration for the run |
| `--notify SPEC` | Notification rule for this run (repeatable, replaces playbook `settings.notify`). See [Notifications](/notifications.md) |
| `--cpu` | Change the cpu dynamically (run only) |
| `--memory` | Change the memory dynamically (run only) |
| `--image` | Specify a custom Docker image (run only) |
| `-r, --region-filter REGION` | Restrict the execution to certain regions (repeatable) |
| `--repo GitHubUser/Repo` | Run the playbook on the latest commit of a GitHub repository (creates a 1-commit scan, run only) |
| `--count` | Number of executions for the run (default: 1, run only) |
| `--delete-report` | Do not keep the report once the run finishes |
| `--delete-output` | Do not keep the output once the run finishes |
| `--save-report` | **Deprecated**: use `--delete-report` instead |
| `--save-output` | **Deprecated**: use `--delete-output` instead |
| `--json` | Print the raw JSON response |
| `--test` | Limit the output to a certain test *(on development)* |
| `--run` | Execute a specific test from the playbook *(on development)* |
| `--name` | Change the name of the playbook dynamically *(on development)* |
| `--storage` | Change the storage dynamically in GB (run only) *(on development)* |
| `--os` | Set the operating system (windows or linux; `run` and `scan`) |
| `--format` | Set output format (plain or md) *(on development)* |
| `--redacted` | Mark parameters as redacted in logs (repeatable) *(on development)* |
| `-i, --include` | Include additional files in execution (repeatable) *(on development)* |
| `--clone` | Clone settings from another report ID *(on development)* |
| `--rate` | Create monitor with rate expression (e.g., "every 5 minutes", run only) *(on development)*. In v2 set `rate` in the playbook `settings:`; `run` creates the monitor automatically |
| `--cron` | Create monitor with cron schedule (e.g., "0 * * * *", run only) *(on development)*. In v2 set `cron` in the playbook `settings:`; `run` creates the monitor automatically |

## Run parametrized playbooks

| Command | Description |
| --- | --- |
| `--data VAR="This is the value of VAR"` | Provide values for the undefined playbook variables |
| `--data VAR="a,b,c" --split VAR=,` | Provide several values for VAR by splitting on a delimiter |

## Playbooks

| Command | Description |
| --- | --- |
| `satori-v2 playbooks` | List the public playbooks catalog |
| `satori-v2 playbooks --json` | List the playbooks as JSON |
| `satori-v2 playbooks --public` | List the public playbooks *(on development)* |
| `satori-v2 playbook satori://...` | Show a certain public playbook |
| `satori-v2 playbook satori://... --json` | Show the public playbook's details as JSON |
| `satori-v2 playbook EXECUTION_ID` | Show the persisted playbook YAML for that execution's job (subject to the execution's visibility: `PUBLIC`, or `UNLISTED` after login, or `PRIVATE` for your tenant) |
| `satori-v2 playbook ID visibility {public, private, unlisted}` | Toggles the playbook's visibility *(on development)* |

## Dashboards

| Command | Description |
| --- | --- |
| `satori-v2` | Show your general dashboard (latest jobs) |
| `satori-v2 --public` | Show your latest public jobs |
| `satori-v2 jobs` | List your jobs (runs, scans, monitors, CI and local executions) |
| `satori-v2 job ID` | Show a job and its last 5 executions |

## Jobs

| Command | Description |
| --- | --- |
| `satori-v2 jobs` | List your jobs |
| `satori-v2 jobs --public` | List your public jobs |
| `satori-v2 jobs --page N -q N` | Paginate the job list |
| `satori-v2 jobs --json` | List your jobs as JSON |
| `satori-v2 job ID` | Show the job ID and its last 5 executions |

## Executions & Output

Every job (run, scan, monitor, CI or local) produces one or more executions. `report ID` and `execution get ID` refer to the same execution ID.

| Command | Description |
| --- | --- |
| `satori-v2 execution get ID` | Show the execution ID |
| `satori-v2 execution list` | List executions as JSON |
| `satori-v2 execution list --job-id ID` | List the executions of a job |
| `satori-v2 execution list --job-type {RUN\|SCAN\|MONITOR\|GITHUB\|LOCAL}` | List the executions of a job type |
| `satori-v2 execution output ID` | Show the output of the execution ID |
| `satori-v2 execution output ID --test TEST_NAME` | Filter specific test output (repeatable) |
| `satori-v2 execution output ID --format {json\|md}` | Show output in specified format |
| `satori-v2 execution files ID` | Download the files created by the execution |
| `satori-v2 execution stop ID` | Stop the execution ID (same as `satori-v2 report ID stop`) |
| `satori-v2 execution delete ID` | Delete the execution ID |
| `satori-v2 output ID` | Show the output of the execution ID |
| `satori-v2 output ID --raw` | Pipe the encoded results to stdout |
| `satori-v2 output ID --test TEST_NAME` | Filter specific test output (repeatable) |
| `satori-v2 output ID --format {json\|md}` | Show output in specified format |

## Stop

| Command | Description |
| --- | --- |
| `satori-v2 report ID stop` | Stop the running report (execution) ID |
| `satori-v2 stop run ID` | Stop the run ID |
| `satori-v2 stop all` | Stop all your queued and running runs |

## Reports

| Command | Description |
| --- | --- |
| `satori-v2 reports` | List reports |
| `satori-v2 reports JOB-ID` | List the reports of a job |
| `satori-v2 reports --status {FINISHED\|CANCELED\|RUNNING\|QUEUED}` | List reports with a certain status |
| `satori-v2 reports --public` | List public reports |
| `satori-v2 reports --page N -q N` | Paginate the report list |
| `satori-v2 reports search [FILTERS]` | Search reports using the filters below |
| `satori-v2 reports download [FILTERS] -n, --path PATH` | Download the outputs of the FINISHED reports that match the filters to PATH (default: current dir) |
| `satori-v2 reports stop [FILTERS]` | Stop the RUNNING reports that match the filters |
| `satori-v2 reports delete [FILTERS]` | Delete the FINISHED and CANCELED reports that match the filters |
| `satori-v2 report ID` | Show the report ID |
| `satori-v2 report ID --json` | Show the JSON of the report ID |
| `satori-v2 report ID output` | Show the output of the report ID |
| `satori-v2 report ID output --json` | Show the JSON's output of the report ID |
| `satori-v2 report ID output --format {json\|md}` | Show output in specified format |
| `satori-v2 report ID output --test TEST_NAME` | Filter specific test output (repeatable) |
| `satori-v2 report ID files` | Download the files created (if Files was set to True in settings) |
| `satori-v2 report ID visibility {public, private, unlisted, contributors}` | Sets the report's visibility (`contributors`: the GitHub contributors of its public repository) |
| `satori-v2 report ID issues` | List the issues of the report ID (accepts the `issues` filters `--status`, `--source`, `--severity`, `--order`, `--page`, `-q`, `--json`) |
| `satori-v2 report ID stop` | Stop the report ID while it is running |
| `satori-v2 report ID delete` | Delete the report ID |
| `satori-v2 report ID --unredacted` | Show unredacted parameters and secrets *(on development)* |
| `satori-v2 report ID issue TEMPLATE_ID` | Create GitHub issue from report *(on development)* |
| `satori-v2 report ID issue TEMPLATE_ID --query "SEARCH"` | Create issue with search query filter *(on development)* |
| `satori-v2 report ID issue TEMPLATE_ID --title "TITLE"` | Create issue with custom title *(on development)* |
| `satori-v2 report ID status` | Get report status *(on development)*. Use `satori-v2 report ID` |

### Report filters

Available on `reports search`, `reports download`, `reports stop`, `reports delete` and `search`:

| Filter | Description |
| --- | --- |
| `--job-type {RUN\|SCAN\|MONITOR\|GITHUB\|LOCAL}` | Filter by job type |
| `--job-id ID` | Filter by job |
| `--id-gt ID` / `--id-lt ID` | Executions created after / before the given execution ID |
| `--global` | Include public executions from other accounts |
| `--status {FINISHED\|CANCELED\|RUNNING\|QUEUED}` | Filter by execution status (repeatable) |
| `--visibility {PUBLIC\|PRIVATE\|UNLISTED}` | Filter by visibility |
| `--from DATETIME` / `--to DATETIME` | Filter by date (ISO 8601) |
| `--report-status {PASS\|FAIL}` | Filter by report result |
| `--severity N` | Filter by severity (`0` Blocker, `1` Critical, `2` High, `3` Medium, `4` Low, `5` Info) |
| `--playbook URI` | Filter by playbook |
| `--q TEXT` | Free text search |
| `-t, --tag TAG` | Filter by tag (repeatable) |
| `--page N`, `-q N` | Pagination |
| `--repo`, `--result`, `--monitor`, `--execution`, `--playbook-type` | v1 filters *(on development)* |

`--notify` is only on the top-level `satori-v2 search` listing (not on `reports download` / `stop` / `delete`). See [Search notify](/notifications.md#search-notify).

## Search

| Command | Description |
| --- | --- |
| `satori-v2 search [FILTERS]` | Search reports using the [report filters](#report-filters) |
| `satori-v2 search [FILTERS] --notify slack://W:C` | List matching reports and send this page to Slack (repeatable) |
| `satori-v2 search [FILTERS] --notify email://user@example.com` | List matching reports and send this page by email (repeatable) |
| `satori-v2 search [FILTERS] --notify discord://CHANNEL` | List matching reports and send this page to Discord (repeatable) |
| `satori-v2 search [FILTERS] --notify telegram://CHAT_ID` | List matching reports and send this page to Telegram (repeatable) |
| `satori-v2 search [FILTERS] --download PATH` | Download the outputs of the matching FINISHED reports to PATH |
| `satori-v2 search [FILTERS] --reports PATH` | Download the matching reports as JSON to PATH |
| `satori-v2 search [FILTERS] --stop` | Stop the matching RUNNING reports |
| `satori-v2 search [FILTERS] --delete` | Delete the matching FINISHED and CANCELED reports (asks for confirmation) |

`--download`, `--reports`, `--stop` and `--delete` are mutually exclusive. `--notify` only applies when listing (no action flag).

## Issues

| Command | Description |
| --- | --- |
| `satori-v2 issues` | List your issues (sorted by severity) |
| `satori-v2 issues EXECUTION-ID` | List the issues of an execution |
| `satori-v2 issues --execution-id ID` | Same as the positional `EXECUTION-ID` |
| `satori-v2 issues --status {OPEN\|INVESTIGATING\|TP\|FIXED\|FP\|ACCEPTED}` | Filter issues by status |
| `satori-v2 issues --exploitability {UNKNOWN\|EXPLOITABLE\|NOT_EXPLOITABLE\|INCONCLUSIVE}` | Filter issues by exploitability |
| `satori-v2 issues --source {ASSERT\|TOOL}` | Filter issues by source |
| `satori-v2 issues --severity LEVELS` | Filter by severity (`BLOCKER`, `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFO`; comma-separated) |
| `satori-v2 issues --reported` | Only the issues with a report published to GitHub (`--unreported` for the ones without) |
| `satori-v2 issues --public-repo` | Only the issues in a public repository (`--private-repo` for the known private ones; issues with no repository are in neither) |
| `satori-v2 issues --exploitability EXPLOITABLE --unreported --public-repo` | The issues left to report |
| `satori-v2 issues --order {ASC\|DESC}` | Order the issues (disables the default severity sort) |
| `satori-v2 issues --page N -q N --json` | Pagination and JSON output |
| `satori-v2 report ID issues` | List the issues of the report ID |
| `satori-v2 issue ISSUE-ID` | Show the issue ISSUE-ID (includes History timeline) |
| `satori-v2 issue ISSUE-ID status {OPEN\|INVESTIGATING\|TP\|FIXED\|FP\|ACCEPTED}` | Set the issue status (`--json` prints the updated issue) |
| `satori-v2 issue ISSUE-ID exploitability {UNKNOWN\|EXPLOITABLE\|NOT_EXPLOITABLE\|INCONCLUSIVE} --reason TEXT` | Set the issue exploitability (`--reason` required except for `UNKNOWN`) |
| `satori-v2 issue ISSUE-ID comment BODY` | Add a comment to the issue (`--json` prints the created comment) |
| `satori-v2 issue ISSUE-ID verify` | Verify the issue with Claude Code (TP/FP) |
| `satori-v2 issue ISSUE-ID import-jsspector-fix REPORT --fingerprint FP --attestation FILE` | Attach a JSSpector-proven fix to an existing issue, after checking its peer-review verdict |
| `satori-v2 run PLAYBOOK --repo GitHubUser/Repo --verify` | After the run, verify every finding the same way |
| `satori-v2 local PLAYBOOK --repo GitHubUser/Repo --verify` | After a local run against a cloned repo, verify every finding |
| `satori-v2 issue ISSUE-ID advisory` | Create a draft external advisory for the issue (it must be `TP` and `EXPLOITABLE`) |
| `satori-v2 issue ISSUE-ID advisory --improve` | Rewrite the draft into a full report with Claude Code, including a CVSS 4.0 vector |
| `satori-v2 issue ISSUE-ID advisory --publish` | Publish the draft advisory to GitHub (needs a severity and a matching CVSS 4.0 vector) |
| `satori-v2 issue ISSUE-ID advisory --status` | Fetch the live GitHub advisory status |
| `satori-v2 issue ISSUE-ID advisory --delete` | Delete the advisory |
| `satori-v2 issue ISSUE-ID publish-issue` | Report the issue through a public GitHub issue that only links to the report on Satori |
| `satori-v2 issue ISSUE-ID publish` | Report the issue as a security advisory or as a public issue, whichever the repository takes |
| `satori-v2 issue ISSUE-ID channel` | Print which of the two the repository takes (`advisory` or `issue`) without publishing |
| `satori-v2 advisories` | List external issues (e.g. GitHub security advisories) you created |
| `satori-v2 advisories --execution-id ID` | List external issues for an execution |
| `satori-v2 advisories --kind {SECURITY_ADVISORY\|ISSUE}` | Filter by kind |
| `satori-v2 advisories --provider GITHUB` | Filter by provider |
| `satori-v2 advisories --order {ASC\|DESC}` | Order the list |
| `satori-v2 advisories --reported` | Only the reports published to GitHub (`--unreported` for the drafts) |
| `satori-v2 advisories --state STATE` | Filter by GitHub state, for example `triage`, `closed` or `open` |
| `satori-v2 advisories --last-word {REPORTER\|OTHER\|NONE}` | Filter by who commented last (`OTHER`: the report is waiting on you) |
| `satori-v2 advisories --order-by {created_at\|reported_at\|last_comment_at}` | The date to order the list by |
| `satori-v2 advisories --page N -q N --json` | Pagination and JSON output |
| `satori-v2 advisory ADVISORY-ID` | Show the external issue ADVISORY-ID |
| `satori-v2 advisory ADVISORY-ID --json` | Show the external issue as JSON |
| `satori-v2 advisory ADVISORY-ID edit --title T --body-file F` | Edit a draft advisory's title or description (`--body TEXT` also works) |
| `satori-v2 advisory ADVISORY-ID edit --severity HIGH --cvss-vector VECTOR` | Set a draft advisory's severity and CVSS 4.0 Base vector (they must match) |
| `satori-v2 advisory ADVISORY-ID visibility {PUBLIC\|PRIVATE\|UNLISTED\|CONTRIBUTORS}` | Set the external issue visibility |

## Repos

| Command | Description |
| --- | --- |
| `satori-v2 repos` | List the repositories connected to CI or tested |
| `satori-v2 repos --order {ASC\|DESC}` | Order the repository list |
| `satori-v2 repos --page N -q N --json` | Pagination and JSON output |
| `satori-v2 run PLAYBOOK --repo GitHubUser/Repo` | Run a playbook on the latest commit of the repository (v2 equivalent of `repo X run`) |
| `satori-v2 run PLAYBOOK --repo GitHubUser/Repo -d KEY=value` | Provide parameters/secrets to the repository run |
| `satori-v2 run PLAYBOOK --repo GitHubUser/Repo --sync --output --report` | Wait for the run and display its output and report |
| `satori-v2 scan GitHubUser/Repo PLAYBOOK -q N` | Run a playbook on the last N commits of the repository (see [Scans](#scans)) |
| `satori-v2 run [PLAYBOOK] --repo GitHubUser` | Run on the latest commit of every repository of the account (up to 100; each repository's own `.satori.yml` without PLAYBOOK) |
| `satori-v2 repo GitHubUser/Repo` | Shows the repository Visibility, CI, Playbook, Status and Result *(on development)* |
| `satori-v2 repo GitHubUser/Repo --pending` | Show pending actions in repo info *(on development)* |
| `satori-v2 repo GitHubUser/Repo run` | Run the repository's playbook on the latest commit *(on development)* |
| `satori-v2 repo GitHubUser/Repo run --playbook="satori://..."` | Run another playbook on the latest commit *(on development)* |
| `satori-v2 repo GitHubUser/Repo run -b BRANCH` | Run on specific branch (default: main) *(on development)* |
| `satori-v2 repo GitHubUser/Repo run -d '{"KEY":"value"}'` | Provide secrets/parameters as JSON *(on development)* |
| `satori-v2 repo GitHubUser/Repo run -s --sync` | Wait for run to complete *(on development)* |
| `satori-v2 repo GitHubUser/Repo run -o --output` | Display command output *(on development)* |
| `satori-v2 repo GitHubUser/Repo run -r --report` | Display test results *(on development)* |
| `satori-v2 repo GitHubUser/Repo run --visibility {public\|private\|unlisted}` | Set run visibility *(on development)* |
| `satori-v2 repo GitHubUser/Repo commits` | Show the list of commits and the reports associated *(on development)* |
| `satori-v2 repo GitHubUser/Repo tests` | List test results *(on development)* |
| `satori-v2 repo GitHubUser/Repo tests -a --all` | Show all test results *(on development)* |
| `satori-v2 repo GitHubUser/Repo tests -l LIMIT` | Limit number of results (default: 100) *(on development)* |
| `satori-v2 repo GitHubUser/Repo tests --fail` | Show only failed tests *(on development)* |
| `satori-v2 repo GitHubUser/Repo playbook list` | List playbooks for repository *(on development)* |
| `satori-v2 repo GitHubUser/Repo playbook add URI` | Add playbook to repository *(on development)* |
| `satori-v2 repo GitHubUser/Repo playbook del URI` | Remove playbook from repository *(on development)* |
| `satori-v2 repo GitHubUser/Repo visibility {public, private, unlisted}` | Toggles the repo's visibility *(on development)* |
| `satori-v2 repo GitHubUser/Repo params` | List parameters/secrets for the repository *(on development; in v2 use `satori-v2 parameters list --repo GitHubUser/Repo` and `satori-v2 secrets list --repo GitHubUser/Repo`)* |
| `satori-v2 repo GitHubUser/Repo params add 'NAME=VALUE'` | Add a parameter/secret to the repository *(on development; in v2 use `satori-v2 parameters set NAME VALUE --repo GitHubUser/Repo` or `satori-v2 secrets set NAME --repo GitHubUser/Repo`)* |
| `satori-v2 repo GitHubUser/Repo params del NAME` | Delete a parameter/secret from the repository *(on development; in v2 use `satori-v2 parameters unset NAME --repo GitHubUser/Repo` or `satori-v2 secrets unset NAME --repo GitHubUser/Repo`)* |

## Monitors

Monitors are created with `satori-v2 run` when the playbook has `cron`, `rate` or `monitor` in its `settings:`.

| Command | Description |
| --- | --- |
| `satori-v2 monitors` | List monitors |
| `satori-v2 monitors --public` | List public monitors |
| `satori-v2 monitors --page N -q N --json` | Pagination and JSON output |
| `satori-v2 monitors --pending` | List monitors with pending actions *(on development)* |
| `satori-v2 monitor ID` | Show the monitor ID |
| `satori-v2 monitor ID start` | Start a monitor ID |
| `satori-v2 monitor ID pause` | Pause a monitor ID |
| `satori-v2 monitor ID cancel` | Cancel a monitor ID |
| `satori-v2 monitor ID stop` | Alias of `cancel` |
| `satori-v2 monitor ID clean` | Delete the reports associated to the monitor ID |
| `satori-v2 monitor ID delete` | Delete the monitor ID |
| `satori-v2 monitor ID visibility {public, private, unlisted}` | Toggles the monitor's visibility |
| `satori-v2 reports ID` | List the reports associated to a monitor ID |

## Scans

| Command | Description |
| --- | --- |
| `satori-v2 scans` | List scans |
| `satori-v2 scans --public` | List public scans |
| `satori-v2 scans --page N -q N --json` | Pagination and JSON output |
| `satori-v2 scan GitHubUser/Repo` | Scan the GitHub repository with its own root `.satori.yml` |
| `satori-v2 scan GitHubUser/Repo playbook.yml` | Scan the GitHub repository with a local playbook (directory sources are not allowed) |
| `satori-v2 scan GitHubUser/Repo --playbook="satori://..."` | Scan the GitHub repository with a public playbook |
| `satori-v2 scan GitHubUser/Repo SOURCE -q N` | Scan the last N commits of the repository (replaces v1 `-c`) |
| `satori-v2 scan "GitHubUser/*" [SOURCE]` | Scan the latest commit of every repository of the account (up to 100) |
| `satori-v2 scan GitHubUser/Repo SOURCE -d KEY=value` | Provide parameters and values |
| `satori-v2 scan GitHubUser/Repo SOURCE --split KEY=DELIMITER` | Split a parameter value into several values |
| `satori-v2 scan GitHubUser/Repo SOURCE -df KEY=PATH` | Load variable values from a file |
| `satori-v2 scan GitHubUser/Repo SOURCE -e KEY VALUE` | Set an environment variable in the container |
| `satori-v2 scan GitHubUser/Repo SOURCE -s --sync` | Wait for scan to complete |
| `satori-v2 scan GitHubUser/Repo SOURCE -r REGION` | Restrict the execution to certain regions (repeatable) |
| `satori-v2 scan GitHubUser/Repo SOURCE --cpu N --memory N --image IMAGE --os OS` | Override the container settings |
| `satori-v2 scan GitHubUser/Repo SOURCE --timeout SECONDS` | Set the timeout of each execution |
| `satori-v2 scan GitHubUser/Repo SOURCE --visibility {public\|private\|unlisted}` | Set scan visibility |
| `satori-v2 scan GitHubUser/Repo SOURCE --json` | Print the raw JSON response |
| `satori-v2 scan GitHubUser/Repo -c N` | Scan a coverage of 1 to 100 of the commits *(on development)*. Use `-q N` (number of commits) |
| `satori-v2 scan GitHubUser/Repo -b BRANCH` | Scan specific branch (default: main) *(on development)* |
| `satori-v2 scan GitHubUser/Repo --from YYYY-MM-DD` | Start date for scanning *(on development)* |
| `satori-v2 scan GitHubUser/Repo --to YYYY-MM-DD` | End date for scanning *(on development)* |
| `satori-v2 scan GitHubUser/Repo --skip-check` | Skip repository existence check *(on development)* |
| `satori-v2 scan GitHubUser/Repo -o --output` | Display command output *(on development)* |
| `satori-v2 scan GitHubUser/Repo -r --report` | Display test results *(on development)*. In v2 `-r` is `--region-filter` |
| `satori-v2 scan GitHubUser/Repo check-commits` | Get the repository commits before scanning *(on development)* |
| `satori-v2 scan GitHubUser/Repo check-forks` | Get the repository forks before scanning *(on development)* |
| `satori-v2 scan ID` | Show scan information |
| `satori-v2 scan ID status` | Show the status of a scan (`--json` for the raw response) |
| `satori-v2 scan ID pause` | Pause a running scan |
| `satori-v2 scan ID resume` | Resume a paused scan |
| `satori-v2 scan ID stop` | Stop the scan |
| `satori-v2 scan ID clean` | Delete the reports associated to the scan |
| `satori-v2 scan ID delete` | Delete the scan |
| `satori-v2 reports ID` | List the reports associated to a scan ID |
| `satori-v2 scan ID reports` | List the reports associated to a scan *(on development)*. Use `satori-v2 reports ID` |
| `satori-v2 scan ID reports -p PAGE` | Show specific page of reports *(on development)*. Use `satori-v2 reports ID --page PAGE` |
| `satori-v2 scan ID reports -l LIMIT` | Set number of results per page (default: 20) *(on development)*. Use `satori-v2 reports ID -q LIMIT` |
| `satori-v2 scan ID clean --delete-commits` | Delete reports and commit records *(on development)* |
| `satori-v2 scan ID visibility {public, private, unlisted}` | Toggles the scan's visibility *(on development)* |

## Shell

| Command | Description |
| --- | --- |
| `satori-v2 shell` | Launch an interactive remote shell container |
| `satori-v2 shell EXECUTION-ID` | Open a shell on the container of a running execution |
| `satori-v2 shell --image IMAGE` | Use a specific Docker image |
| `satori-v2 shell --cpu CPU` | Set CPU allocation (AWS Fargate) |
| `satori-v2 shell --memory MEMORY` | Set memory allocation (AWS Fargate) |
| `satori-v2 shell -r REGION, --region-filter REGION` | Select AWS region (repeatable) |
| `satori-v2 shell sessions` | List your shell sessions (replaces v1 `shells`) |
| `satori-v2 shell sessions --page N -q N --json` | Pagination and JSON output |
| `satori-v2 shell --timeout SECONDS` | Set session duration limit *(on development)* |
| MCP SSH tools | `create_ssh_session`, `get_ssh_session`, `list_ssh_sessions`, `exec_in_session`, `stop_ssh_session`, `ssh_into_execution` — see [Remote sandbox (SSH)](/modes/mcp/tools#remote-sandbox-ssh-notes) |

## Shards

| Command | Description |
| --- | --- |
| `satori-v2 shards --shard X/Y --input INPUT` | Divide massive datasets into smaller chunks for distributed processing |
| `--shard X/Y` | Shard index X out of Y total shards (required) |
| `--input INPUT` | Input file path or direct IP/CIDR/range/domain/URL (required) |
| `--exclude PATH or ENTRY` | Exclusion file path, or one direct IP, CIDR or IP range to exclude (IP addresses only; use a file for several ranges) |
| `--seed N` | Seed for deterministic pseudorandom distribution (default: 1) |
| `--results PATH` | Output file path (writes to stdout if omitted) |

## Organizations

Organizations are accounts shared by their members. Commands act on your own account unless you select an organization. See [Organizations](/organizations.md).

| Command | Description |
| --- | --- |
| `satori-v2 organizations` | List your personal account and your organizations (ID, name, plan, your role) |
| `satori-v2 organizations create NAME` | Create an organization you own (ENTERPRISE plan only) |
| `satori-v2 organizations personal` | Act on your own account again |
| `satori-v2 organization ORG-ID` | Show the organization and your role |
| `satori-v2 organization ORG-ID use` | Act on it in the following commands (saved per `--profile`) |
| `satori-v2 organization ORG-ID rename NAME` | Rename it (OWNER/ADMIN) |
| `satori-v2 organization ORG-ID delete [--yes]` | Delete it with all of its jobs, reports and findings (OWNER). `--yes` skips the confirmation |
| `satori-v2 organization ORG-ID members` | List members and roles |
| `satori-v2 organization ORG-ID add EMAIL [--role {OWNER\|ADMIN\|MEMBER}]` | Add a user who has logged in to Satori (default `MEMBER`) |
| `satori-v2 organization ORG-ID add --github USERNAME [--role {OWNER\|ADMIN\|MEMBER}]` | The same, by GitHub username |
| `satori-v2 organization ORG-ID role USER-ID ROLE` | Change a member's role |
| `satori-v2 organization ORG-ID remove USER-ID` | Remove a member, or leave with your own user ID |
| `satori-v2 organization Personal add EMAIL` | Share your personal account (`members`, `role` and `remove` work too). See [Sharing your personal account](/organizations.md#sharing-your-personal-account) |
| `COMMAND ... --org ORG` | Run one command on the organization ORG (ID or name) |

## Saved parameters and secrets

Saved values are applied to every new job (`run`, `scan`, monitors). Precedence: yours < the repository's < the job's. See [Saved parameters and secrets](/notifications.md#saved-parameters-and-secrets).

| Command | Description |
| --- | --- |
| `satori-v2 parameters list` | List your saved parameters |
| `satori-v2 parameters set NAME VALUE...` | Save a parameter (several values, like repeating `-d NAME=VALUE`) |
| `satori-v2 parameters unset NAME` | Delete a saved parameter |
| `satori-v2 secrets list` | List your saved secrets (names only, values are never shown) |
| `satori-v2 secrets set NAME` | Save a secret (prompts for the value without echoing it, or reads it from stdin) |
| `satori-v2 secrets unset NAME` | Delete a saved secret |
| `--repo owner/repo` | On any of the above: the values of one repository instead of yours |

## Webhooks

A `to=webhook://NAME` notify rule sends a signed JSON event to a saved webhook. See [Webhooks](/notifications.md#webhooks).

| Command | Description |
| --- | --- |
| `satori-v2 webhook list` | List the saved webhooks |
| `satori-v2 webhook add NAME URL` | Save a webhook; prints its signing secret once |
| `satori-v2 webhook add NAME URL --header 'NAME: VALUE'` | Send a header with every delivery (repeatable; `--header NAME` asks for the value) |
| `satori-v2 webhook add NAME URL --wrap FIELD` | Send the event as a JSON string in `FIELD` |
| `satori-v2 webhook add NAME URL --include findings` | Add the findings to `execution.finished` |
| `satori-v2 webhook test NAME` | Send a test event and print the answer |
| `satori-v2 webhook rotate NAME` | Replace the signing secret |
| `satori-v2 webhook remove NAME` | Delete a webhook |

## Settings

Personal account settings via `GET` / `PATCH /settings` (GitHub PAT, AI, notification defaults).

| Command | Description |
| --- | --- |
| `satori-v2 settings` | List profile, github, AI, notify and automation settings |
| `satori-v2 settings KEY` | View one key (secrets show `configured` / `(not set)`) |
| `satori-v2 settings KEY VALUE` | Set a key |
| `satori-v2 settings KEY --clear` | Clear a key |
| `satori-v2 settings github TOKEN` | Set GitHub PAT (`config pat` is an alias) |
| `satori-v2 settings ai.anthropic KEY` | Store Anthropic API key (`ai.openai`, `ai.openrouter` likewise) |
| `satori-v2 settings connect openrouter` | Connect OpenRouter with OAuth (or paste a key with `ai.openrouter`) |
| `satori-v2 settings ai.playbooks.budget 5` | USD each execution of an AI playbook may spend (default 10; `.provider` likewise) |
| `satori-v2 settings ai.provider anthropic` | Select AI provider (picks a default model) |
| `satori-v2 settings ai.model_id MODEL` | Set model for the current provider |
| `satori-v2 settings email user@example.com` | Notify keys: `default`, `email`, `slack_workspace`, `slack_channel`, `discord`, `telegram` |
| `satori-v2 settings name "Ada Lovelace"` | Set the name shown on your profile |
| `satori-v2 settings fix_prs true` | Open a pull request for each fix without asking (`false` or `--clear` turns it off) |
