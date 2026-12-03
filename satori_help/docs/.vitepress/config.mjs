import { defineConfig } from "vitepress";
import llmstxt from "vitepress-plugin-llms";

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "Satori CI Documentation",
    description:
        "Satori CI is an Automated Testing platform that asserts the behavior of command executions. Testing software and systems using our Playbook marketplace or by defining your own playbooks",
    sitemap: { hostname: "https://docs.satori.ci" },
    vite: {
        plugins: [llmstxt()],
    },
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        logo: "https://satori.ci/img/logo.svg",
        search: { provider: "local" },
        nav: [
            { text: 'Blog', link: 'https://blog.satori.ci' },
            { text: 'Plans', link: 'https://satori.ci/#plans' },
            { text: 'Public', link: 'https://satori.ci/public' },
            { text: 'Playbooks', link: 'https://satori.ci/playbooks' }
        ],
        sidebar: [
            { text: "Intro", link: "/README" },
            {
                text: "Getting Started",
                link: "/getting-started/install",
                items: [
                    {
                        text: "Installation",
                        link: "/getting-started/install",
                    },
                    {
                        text: "Polyglot Hello World Test",
                        link: "/getting-started/hello_world",
                    },
                    {
                        text: "Satori Playbooks",
                        link: "/getting-started/playbooks",
                    },
                    {
                        text: "Results",
                        link: "/getting-started/execution-data",
                    },
                ],
            },
            {
                text: "Playbooks",
                link: "/playbooks/language",
                items: [
                    { text: "Executions", link: "/playbooks/execution" },
                    { text: "Asserts", link: "/playbooks/asserts" },
                    { text: "Inputs", link: "/playbooks/inputs" },
                    { text: "Settings", link: "/playbooks/settings" },
                    { text: "Tool output", link: "/playbooks/tool-output" },
                ],
            },
            {
                text: "Execution modes",
                link: "/modes/modes",
                items: [
                    {
                        text: "MCP",
                        items: [
                            { text: "Setup", link: "/modes/mcp/setup" },
                            { text: "Setup (Agents)", link: "/modes/mcp/setup-agents" },
                            { text: "Tools", link: "/modes/mcp/tools" },
                            { text: "Agent rules", link: "/modes/mcp/agent-rules" },
                            { text: "Subagents", link: "/modes/mcp/subagents" },
                            { text: "Reference", link: "/modes/mcp/reference" },
                        ],
                    },
                    { text: "Run", link: "/modes/run" },
                    { text: "Executions & Output", link: "/modes/executions" },
                    { text: "Shell", link: "/modes/shell" },
                    {
                        text: "CI",
                        items: [
                            { text: "GitHub Application", link: "/modes/ci/github" },
                            { text: "GitLab", link: "/modes/ci/gitlab" },
                            { text: "Jenkins", link: "/modes/ci/jenkins" },
                            { text: "Programmatic", link: "/modes/ci/programmatic" },
                        ],
                    },
                    { text: "Monitor", link: "/modes/monitor" },
                    { text: "Scan", link: "/modes/scan" },
                    { text: "Shards", link: "/modes/shards" },
                ],
            },
            { text: "Repositories", link: "/repo" },
            { text: "Issues", link: "/issues" },
            { text: "AI providers", link: "/ai-providers" },
            { text: "Organizations", link: "/organizations" },
            {
                text: "Notifications",
                link: "/notifications",
                items: [
                    { text: "Settings Command", link: "/notifications#satori-v2-settings" },
                    { text: "Saved parameters and secrets", link: "/notifications#saved-parameters-and-secrets" },
                    { text: "Slack", link: "/notifications#slack" },
                    { text: "Discord", link: "/notifications#discord" },
                    { text: "Email", link: "/notifications#email" },
                    { text: "Telegram", link: "/notifications#telegram" },
                    { text: "Webhooks", link: "/notifications#webhooks" },
                    { text: "Datadog", link: "/notifications#datadog" },
                ],
            },
            { text: "Cheatsheet", link: "/cheatsheet" },
        ],

        socialLinks: [
            { icon: "github", link: "https://github.com/satorici/cli-v2" },
        ],
    },
});
