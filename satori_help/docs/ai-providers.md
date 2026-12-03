# AI providers

Satori uses AI in two places, both paid with your own provider account:

- **Issue analysis**: the dashboard and `satori-v2` ask your chosen provider (Anthropic, OpenAI or OpenRouter) whether a finding is exploitable and how to fix it.
- **AI in official playbooks**: playbooks such as `satori://code/javascript/jsspector-ai.yml` ask a model for fixes while they run. They always go through OpenRouter and Satori's LLM proxy, within a budget per execution.

Configure both in the dashboard, **Settings > AI Providers** (`https://dashboard.satori.ci/settings#ai`), or with `GET` / `PATCH /settings` under `ai`.

## Keys are stored encrypted

Every provider key is encrypted with a KMS key that only Satori's API can use, bound to you and to the provider. It is decrypted only for the moment Satori calls the provider for you, and it is never shown again, logged or sent to a playbook.

## Connect OpenRouter

OpenRouter connects in either of two ways. Connecting again either way replaces the key stored before.

### With OpenRouter's sign-in (OAuth)

1. In **Settings > AI Providers**, choose **Connect OpenRouter**.
2. Sign in to OpenRouter and approve. OpenRouter creates a key just for Satori, labelled `Satori`, with a total limit of **1,000 USD** and no expiry. You can change both on OpenRouter's screen before you approve.
3. OpenRouter sends you back to the dashboard, which finishes the connection.

The card then shows the key's state, its limit, what it has spent and when it expires, as OpenRouter reports them, and warns you when it nears its limit or stops working. Satori can't raise or change the limit: do that on OpenRouter, or reconnect.

### With a pasted key

Create a key at [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys), preferably with a limit, then paste it in the OpenRouter row of **Settings > AI Providers** and choose **Save key**. You can also run `satori-v2 settings ai.openrouter sk-or-v1-...`, or call `PATCH /settings` with `ai.credentials.openrouter`. The card shows the same state, limit and usage as for an OAuth key.

### Disconnect

**Disconnect** deletes the key from Satori (`null` in `PATCH /settings` does the same). To revoke it on OpenRouter too, delete the key at [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys).

## Anthropic and OpenAI

Paste their keys as before. Neither offers a way for an app to obtain a key for you, so to limit what a key can spend, give Satori a dedicated one:

- **Anthropic**: create a workspace for Satori in the [Claude Console](https://console.anthropic.com), set a spend limit on it, and paste a key from that workspace.
- **OpenAI**: create a project for Satori, or a key with a spend limit, in the [OpenAI platform](https://platform.openai.com), and paste that key.

## AI in official playbooks

An official playbook that calls an LLM never sees your OpenRouter key. While one of its executions runs, Satori gives that execution, and only the official playbook's own commands, two values:

| Input | Value |
| --- | --- |
| `LLM_BASE_URL` | Satori's LLM proxy, compatible with Anthropic's Messages API |
| `LLM_API_KEY` | A token for this execution only |

Nothing else can set them there: not a parameter, a saved secret or your repository's `.satori.yml`. Your repository's own commands never get the token; in them `LLM_BASE_URL` and `LLM_API_KEY` are ordinary inputs, for your own use.

The proxy forwards each request to OpenRouter with your key and holds it to these rules:

- **Budget per execution**: each execution may spend at most its budget, **10 USD** by default. Before each request the proxy reserves its most expensive possible cost and refuses the request (HTTP 402) when the rest of the budget can't cover it, so the budget is never exceeded, even with parallel requests. The playbook then finishes with what it found without AI.
- **Model**: the one the playbook asks for, forwarded untouched. JSSpector uses its own Claude Sonnet and Opus models; pass `MODEL` to a job to use another (for example `-d MODEL=anthropic/claude-sonnet-5.5`).
- **Provider**: OpenRouter serves a model from several companies' servers (for Claude: Anthropic, Amazon Bedrock, Google Vertex), and normally picks one per request. An optional provider (for example `anthropic`) pins every request to that one, with no fallback, so its price and data policy hold. A provider that doesn't serve the model makes the request fail.
- **Only while the execution runs**: the token stops working when the execution ends. Even if code under test read it, it could spend at most what is left of that execution's budget.

What each execution spent is shown as its **AI cost** (`data.ai_cost`, USD), next to its compute cost; a run adds up its executions' (`ai_cost`).

Set the defaults in **Settings > AI Providers > Playbooks**, or with the API:

```json
PATCH /settings
{"ai": {"playbooks": {"provider": "anthropic", "budget": 5}}}
```

`budget` is in USD, more than 0 and at most 1,000; `null` resets a field. A job's `PROVIDER` parameter overrides the provider for that job.

There are two caps, and both apply:

| Cap | Set where | Limits |
| --- | --- | --- |
| Budget per execution | Satori Settings | One execution |
| OpenRouter key limit | OpenRouter | Everything the key spends, issue analysis included |

There is no monthly cap in Satori: many executions can add up to the key's limit, and when it runs out AI stops everywhere until you raise it on OpenRouter.

### Running an AI playbook on your machine

A [local run](modes/run.md) (`satori-v2 local`) runs on your machine, so there is no proxy and no budget: `LLM_BASE_URL` and `LLM_API_KEY` point the playbook at any Anthropic-compatible endpoint. Set them in your environment rather than with `-d`, which stores parameters with the job:

```bash
export LLM_BASE_URL=https://openrouter.ai/api LLM_API_KEY=sk-or-...
satori-v2 local ./ --playbook satori://code/javascript/jsspector-ai.yml -d MODEL=anthropic/claude-sonnet-5.5
```

Leave `LLM_BASE_URL` unset to use Anthropic's API with an Anthropic key, or both unset to use your Claude Code login.
