import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import config from "./src/config/config.json";
import { remarkModifiedTime } from "./src/lib/utils/remarkModifiedTime.mjs";
import remarkToc from "remark-toc";

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

// https://astro.build/config
export default defineConfig({
  site: process.env.DEPLOY_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : config.site.base_url),
  base: process.env.DEPLOY_BASE_PATH || config.site.base_path || "/",
  trailingSlash: "ignore",
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  i18n: {
    defaultLocale: "ca",
    locales: ["ca", "es", "en"],
  },
  integrations: [
    react(),
    sitemap(),
    mdx(),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkModifiedTime, [remarkToc, { heading: "Taula de continguts", maxDepth: 4 }]],
    }),
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
    extendDefaultPlugins: true,
  },
});
