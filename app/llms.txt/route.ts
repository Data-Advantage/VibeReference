import { getCategoryWithCount, getAllTopics } from "@/lib/directory";
import { CLUSTER, DATA_ADVANTAGE_STACK, OPERATOR, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/*
 * /llms.txt for answer engines (playbook SEO-08). Built from content/ at build
 * time so sections and counts never go stale.
 */
const START_HERE = [
  ["AI coding agent taxonomy", "/ai-development/ai-coding-agent-taxonomy"],
  ["Local vs cloud AI coding agents", "/ai-development/local-vs-cloud-ai-coding-agents"],
  ["Claude Code vs Cursor", "/ai-development/claude-code-vs-cursor"],
  ["Choosing your tech stack", "/guides/choosing-your-tech-stack"],
  ["AI app hosting decision framework", "/cloud-and-hosting/ai-app-hosting-decision-framework"],
];

export function GET() {
  const categories = getCategoryWithCount();
  const total = getAllTopics().length;

  const lines: string[] = [
    "# VibeReference",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `VibeReference has ${total} articles in ${categories.length} sections. It is free to read with no sign-up, and is run by ${OPERATOR.name} (${OPERATOR.url}).`,
    "",
    "## The Data Advantage builder path",
    "",
    ...CLUSTER.map((site, i) => `${i + 1}. [${site.name}](${site.url}): ${site.job}`),
    "",
    "## Start here",
    "",
    ...START_HERE.map(([label, path]) => `- [${label}](${SITE_URL}${path})`),
    "",
    "## Sections",
    "",
    ...categories.map(
      (cat) => `- [${cat.label}](${SITE_URL}/${cat.slug}): ${cat.description} (${cat.count} articles)`,
    ),
    "",
    "## The stack Data Advantage uses",
    "",
    ...DATA_ADVANTAGE_STACK.map(
      (item) => `- ${item.layer}: [${item.choice}](${SITE_URL}${item.href}). ${item.detail}`,
    ),
    "",
    "## Optional",
    "",
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [Privacy policy](${SITE_URL}/policy)`,
    `- [Terms of use](${SITE_URL}/terms)`,
    "- [LLMReference: model and provider reference](https://www.llmreference.com)",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
