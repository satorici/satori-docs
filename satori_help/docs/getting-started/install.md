---
next:
  text: 'Hello World Test'
  link: '/getting-started/hello_world'
---

# Install

We offer various installation options and integrations to fit your development workflow. You can connect Satori via CLI, which can be installed using pip, or integrate it with your [GitHub Application](../modes/ci/github.md). Additionally, we support integration with other CI/CD platforms, such as [GitLab](../modes/ci/gitlab.md) or [Jenkins](../modes/ci/jenkins.md). To enhance your experience and better visualize your test results, we provide a user-friendly web interface <https://satori.ci>.

## Install Satori CI GitHub App

We recommend that you use your GitHub account to automatically test your repositories. You can create an account without GitHub, but that won't allow you to scan for repositories' bugs.

**Step 1: Install the Satori CI GitHub App**

1. Go to the [Satori CI GitHub App page](https://github.com/apps/satorici). Authenticate with GitHub to proceed with the installation.

![Satori CI GitHub Install](../modes/ci/img/github_1.png)

1. Click on **Configure**.

![Install Satori CI on your account](../modes/ci/img/github_2.png)

1. Choose the GitHub accounts where you are installing the Satori CI App.
2. Select the repositories where you want to install the app. We recommend to select **All repositories**.

![Select your GitHub repositories where you will use Satori](../modes/ci/img/github_3.png)

Once you are done, click on **Save**.

If you are pushing code, we will check it with the repository playbooks and the default playbooks defined. Your code only lives within the virtual machines that are present during the execution, it only remains on your GitHub account.

---

## Install Satori CLI

The CLI interface is the best way to interact with Satori. New functionalities get pushed here first, which allows us to test ourselves before pushing the new features to the web.

**Step 1: Install the Satori-CI CLI**

Open your command line terminal and execute the following command to install the Satori CLI:

```console
pip install satori-ci
```

The CLI needs Python 3.10 or later. Two commands, [`issue ID verify`](../issues.md#verifying-an-issue) and `issue ID advisory --improve`, also need `git` and the [Claude Code](https://docs.anthropic.com/en/docs/claude-code) CLI (`claude`) on your `PATH`; nothing else does.

You can also install it with `uv tool install satori-ci`. The command is `satori`; to update it later, run `satori update`. It replaces the v1 CLI, which was published under the same name.

![PyPI install](img/install_1.png)

**Step 2: Obtain Your Satori Token**

To use Satori-CI, you need to get your API Token. Follow these steps:

1. Log in to the [dashboard](https://dashboard.satori.ci).
2. Open **API tokens** in the sidebar and create a token: give it a name, the access it needs and an expiration.
3. Copy the token (it starts with `sat_`). It is shown only once.

A token only does what its scopes allow. Each resource has a `read` scope, which lists and shows, and a `write` scope, which does everything else:

| Resource | Scopes | Write lets the token |
| --- | --- | --- |
| Jobs | `jobs:read`, `jobs:write` | Run, schedule, stop and delete jobs |
| Reports | `executions:read`, `executions:write` | Stop, delete and share reports |
| Findings | `findings:read`, `findings:write` | Triage, comment and request AI fixes |
| Advisories | `advisories:read`, `advisories:write` | Create, publish and delete advisories |
| Repositories | `repos:read`, `repos:write` | Open playbook pull requests |
| SSH | `ssh:read`, `ssh:write` | Open sessions (`read` connects to a running execution) |
| Settings | `settings:read`, `settings:write` | Change settings and saved parameters and secrets |
| Organizations | `organizations:read`, `organizations:write` | Create, rename and delete organizations and manage members |

For everyday CLI use, check both boxes of the **All resources** row. A token expires after 7, 30, 90 (the default) or 365 days, or never. It can be limited to one [organization](../organizations.md), and then it only acts on that one. Tokens are created and revoked only in the dashboard: a token cannot create another. A command that needs a scope the token lacks is refused.

An API token from the v1 Profile page at [satori.ci](https://satori.ci/login) still works.

**Step 3: Configure Satori-CI**

Run the next command and paste your Satori CI API Token when it asks for it. The token is not shown as you paste it:

```console
satori config token
```

You can also pipe the token in, for example `pbpaste | satori config token -` on macOS. Both ways keep the token out of your shell history and the process list. In CI, set the `SATORI_TOKEN` environment variable instead (see below).

`satori config token YOUR_TOKEN` still works. If you use it, start the command with a space so the shell doesn't save it to history. In zsh this needs `setopt HIST_IGNORE_SPACE`, and in bash `HISTCONTROL=ignorespace`.

![Satori CLI Config Token](img/install_2.png)

**Configuration**

The token is stored in `~/.satori_credentials.yml`, one section per profile. `satori config token` writes to the `default` profile; use `--profile NAME` (e.g. `satori config token --profile work`) to keep another token on a separate profile. `--profile` is accepted by `satori config` and by the commands that save the default organization (`organization ORG-ID use` and `organizations personal`); for any other command, select the profile with the `SATORI_PROFILE` environment variable. Run `satori config` to print the current configuration, or `satori config KEY` to print one value. The token is shown as `***`, and the CLI never prints it.

To set a GitHub personal access token used by the platform (for example for advisory workflows), run `satori config pat`, which asks for the PAT without echoing it (or `satori settings github YOUR_GITHUB_PAT`). Check the active profile, your name and email, and whether a PAT is configured with `satori whoami` or `satori settings github`.

The following environment variables are read directly and take precedence over the credentials file:

- `SATORI_TOKEN`: the API token to use (handy for CI, no `config` step needed).
- `SATORI_PROFILE`: the profile to use (overrides `--profile`).
- `SATORI_ENDPOINT`: the API endpoint (default: `https://api-v2.satori.ci`).

Two more variables change where the CLI points, and are only needed for a non-default deployment:

- `SATORI_DASHBOARD_URL`: the base URL of the dashboard links the CLI prints, such as report and advisory links (default: `https://dashboard.satori.ci`).
- `SATORI_PLAYBOOKS_ENDPOINT`: the endpoint of the public playbooks catalog used by `satori playbooks` and `satori playbook satori://...` (default: the Satori catalog).

### Next Steps

Learn how to automatically test "[Hello World](../getting-started/hello_world.md)".

---

If you need any help, please reach out to us on [Discord](https://discord.gg/NJHQ4MwYtt) or via [Email](mailto:support@satori.ci)
