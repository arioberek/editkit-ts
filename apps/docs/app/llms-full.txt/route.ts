import { siteUrl, source } from "@/lib/source";

// Static export: emitted once at build time as /llms-full.txt.
export const revalidate = false;

export async function GET() {
  const pages = await Promise.all(
    source.getPages().map(async (page) => {
      const text = await page.data.getText("processed");
      return `# ${page.data.title} (${siteUrl}${page.url})\n\n${text.trim()}`;
    }),
  );

  return new Response(`${pages.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
