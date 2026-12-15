# Shell

The `satori shell` command launches an interactive remote shell inside a container. This is useful for exploring an environment, debugging a playbook, or trying out commands before adding them to a playbook.

## Launch a Shell

```sh
satori shell
```

This starts a remote container and connects you to an interactive session over SSH.

## Attach to a Running Execution

You can also open a shell **inside the container of an execution that is currently running**, which is handy to inspect the environment of a playbook while it runs:

```sh
satori shell EXECUTION-ID
```

The execution ID is the one shown by `satori run`, `satori reports` or `satori report ID`. The container options below do not apply in this case, since the container already exists. The execution must belong to the account or organization you are acting on: another account's execution is refused even when its report is public.

## Options

You can customize the container running your session:

| Flag | Description | Example |
| --- | --- | --- |
| `--image IMAGE` | Docker image for the container | `satori shell --image debian` |
| `--cpu CPU` | CPU allocation (AWS Fargate) | `satori shell --cpu 512` |
| `--memory MEMORY` | Memory allocation (AWS Fargate) | `satori shell --memory 1024` |
| `-r, --region-filter REGION` | Region where the container is started (repeatable). Replaces the v1 `--region` flag | `satori shell -r us-east-1` |

Example combining several options:

```sh
satori shell --image debian --cpu 512 --memory 1024 -r us-east-1
```

::: warning On development
`--timeout` (session duration limit) and the old `--region` spelling are not available yet in CLI v2. The v1 syntax is kept here for reference.
:::

| Flag | Description | Example |
| --- | --- | --- |
| `--region REGION` | AWS region (repeatable) *(renamed to `-r/--region-filter`)* | `satori shell --region us-east-1` |
| `--timeout SECONDS` | Session duration limit in seconds *(on development)* | `satori shell --timeout 600` |

```sh
satori shell --image debian --cpu 512 --memory 1024 --timeout 600
```

## List Shell Sessions

You can list your shell sessions with:

```sh
satori shell sessions
```

Pagination and output flags:

| Flag | Description | Example |
| --- | --- | --- |
| `-q, --quantity NUMBER` | Number of sessions per page (default: 10). `-l/--limit` is an alias | `satori shell sessions -q 20` |
| `--page NUMBER` | Show a specific page of results | `satori shell sessions --page 2` |
| `--json` | Print the list as JSON | `satori shell sessions --json` |

::: warning On development
The v1 command `satori shells` has been renamed to `satori shell sessions` in CLI v2, and its `-p` short flag for `--page` is not available. The v1 syntax is kept here for reference.
:::

```sh
satori shells
satori shells -q 20
satori shells -p 2
```

## AI agents

`satori shell` is for interactive use in a terminal. AI agents connected through the [MCP server](/modes/mcp/setup) should use the remote-sandbox tools instead — see [Remote sandbox (SSH) notes](/modes/mcp/tools#remote-sandbox-ssh-notes).

| CLI | MCP equivalent |
| --- | --- |
| `satori shell` | `create_ssh_session` then `exec_in_session` (no TTY; always `stop_ssh_session` when done) |
| `satori shell EXECUTION-ID` | `ssh_into_execution` (credentials for the user; the MCP cannot host an interactive shell) |
| `satori shell sessions` | `list_ssh_sessions` / `get_ssh_session` |
