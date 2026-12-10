import { siteUrl, source } from "@/lib/source";

// Static export: emitted once at build time as /llms.txt.
export const revalidate = false;

export function GET() {
  const lines = [
    "# editkit",
    "",
    "> Robust LLM edit-format toolkit for TypeScript. Parse and apply SEARCH/REPLACE blocks, unified diffs, and whole-file edits with battle-tested fuzzy matching ported from aider.",
    "",
    `The full text of every page is at ${siteUrl}/llms-full.txt.`,
    "",
    "## Docs",
    "",
    ...source.getPages().map((page) => {
      const description = page.data.description ? `: ${page.data.description}` : "";
      return `- [${page.data.title}](${siteUrl}${page.url})${description}`;
    }),
  ];

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
