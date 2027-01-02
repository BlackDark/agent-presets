/**
 * The sidebar. The label is also the page title (browser tab, link preview,
 * previous/next); the H1 on the page comes from the Markdown.
 * Slugs are paths under docs/ without .md; docs/guides/index.md is `guides`.
 */
type Page = readonly [slug: string, label: string];
type Group = { label: string; collapsed?: boolean; items: readonly (Page | Group)[] };

export const nav: readonly (Page | Group)[] = [
  ["index", "Start"],
  ["install", "Install"],
  ["features", "Features"],
  ["configuration", "Configuration"],
  ["faq", "FAQ"],
];

const isPage = (entry: Page | Group): entry is Page => Array.isArray(entry);

const pages = (entries: readonly (Page | Group)[]): Page[] =>
  entries.flatMap((entry) => (isPage(entry) ? [entry] : pages(entry.items)));

export const labels: ReadonlyMap<string, string> = new Map(pages(nav));

type SidebarItem =
  | { label: string; slug: string }
  | { label: string; collapsed: boolean; items: SidebarItem[] };

export const sidebar = (entries: readonly (Page | Group)[] = nav): SidebarItem[] =>
  entries.map((entry) =>
    isPage(entry)
      ? { slug: entry[0], label: entry[1] }
      : {
          label: entry.label,
          collapsed: entry.collapsed ?? false,
          items: sidebar(entry.items),
        },
  );
