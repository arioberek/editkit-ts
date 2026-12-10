import "./global.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "editkit — robust LLM edit-format toolkit for TypeScript";
const description =
  "Parse and apply SEARCH/REPLACE blocks, unified diffs, and whole-file edits with battle-tested fuzzy matching ported from aider.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · editkit",
  },
  description,
  metadataBase: new URL("https://editkit.arielton.com"),
  openGraph: {
    type: "website",
    siteName: "editkit",
    title,
    description,
    images: "/og/docs/image.png",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: "/og/docs/image.png",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider search={{ options: { type: "static" } }}>{children}</RootProvider>
      </body>
    </html>
  );
}
