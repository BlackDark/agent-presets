// Docs site from ../docs/ (Astro Starlight starter, from BlackDark/agent-presets).
import { unified } from "@astrojs/markdown-remark";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { sidebar } from "./src/nav.ts";
import { rehypeHeadingSlugs } from "./src/plugins/rehype.ts";
import { remarkPythonMarkdown } from "./src/plugins/remark.ts";
import { DESCRIPTION, REPO, SITE, TITLE } from "./src/site.ts";

export default defineConfig({
  site: SITE,
  base: new URL(SITE).pathname,
  // src/pages.ts turns .md links into these .html URLs
  build: { format: "file" },
  markdown: {
    // Python-Markdown sets no typographic characters; keep GitHub rendering as is
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkPythonMarkdown],
      rehypePlugins: [rehypeHeadingSlugs],
    }),
  },
  integrations: [
    starlight({
      title: TITLE,
      description: DESCRIPTION,
      defaultLocale: "root",
      locales: { root: { label: "English", lang: "en" } },
      markdown: { processedDirs: ["../docs"] },
      social: [{ icon: "github", label: "Source code on GitHub", href: REPO }],
      editLink: { baseUrl: `${REPO}/edit/main/docs/` },
      lastUpdated: true,
      components: { PageTitle: "./src/components/PageTitle.astro" },
      sidebar: sidebar(),
    }),
  ],
});
