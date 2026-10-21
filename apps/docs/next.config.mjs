import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Static export for Cloudflare Workers static assets (every page is prerendered).
  output: "export",
  transpilePackages: ["editkit"],
};

export default withMDX(config);
