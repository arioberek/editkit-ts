import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import {
  createFileSystemGeneratorCache,
  createGenerator,
  remarkAutoTypeTable,
} from "fumadocs-typescript";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    // Keeps each page's processed Markdown so /llms-full.txt can read it with getText("processed").
    postprocess: { includeProcessedMarkdown: true },
  },
});

const generator = createGenerator({
  cache: createFileSystemGeneratorCache(".next/fumadocs-typescript"),
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [[remarkAutoTypeTable, { generator }]],
  },
});
