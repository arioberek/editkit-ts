import { defineConfig, defineDocs } from "fumadocs-mdx/config";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    // Keeps each page's processed Markdown so /llms-full.txt can read it with getText("processed").
    postprocess: { includeProcessedMarkdown: true },
  },
});

export default defineConfig({
  mdxOptions: {
    // Allow editkit's SEARCH/REPLACE fences to render as plain text inside code blocks.
    // The default highlighter handles `ts`, `tsx`, `bash`, `diff`, `text`.
  },
});
