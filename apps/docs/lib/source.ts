import { docs } from "@/.source/server";
import { type InferPageType, loader } from "fumadocs-core/source";

export const siteUrl = "https://editkit.arielton.com";

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

// Each docs page gets a prerendered Open Graph image at /og/docs/<slugs>/image.png.
export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, "image.png"];
  return { segments, url: `/og/docs/${segments.join("/")}` };
}
