import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { glob, type Loader } from "astro/loaders";
import { labels } from "./nav.ts";
import { pageId } from "./pages.ts";

/** Date of the last commit touching the file; false for uncommitted pages. */
const lastCommit = (file: string): Date | false => {
  const git = spawnSync("git", ["log", "-1", "--format=%cI", "--", file], {
    cwd: resolve(file, ".."),
    encoding: "utf-8",
  });
  if (git.status !== 0) throw new Error(`git log ${file}: ${git.stderr}`);
  return git.stdout.trim() ? new Date(git.stdout.trim()) : false;
};

const titleFromSlug = (id: string): string => {
  const name = id.split("/").at(-1) ?? id;
  const words = name.replaceAll("-", " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : id;
};

/**
 * The Markdown files in ../docs, as they lie in the repo. What Starlight needs
 * from frontmatter but the files do not carry comes from nav.ts (the page
 * title) and git (the last-updated date).
 */
export const docs = (): Loader => {
  const files = glob({
    base: "../docs",
    pattern: ["**/*.md", "!adr/**", "!backlog/**", "!glossary.md"], // internal notes
    generateId: ({ entry }) => pageId(entry),
  });
  return {
    name: "repo-docs",
    load: (context) =>
      files.load({
        ...context,
        parseData: (entry) => {
          const file = resolve(fileURLToPath(context.config.root), entry.filePath ?? "");
          const data = entry.data as Record<string, unknown>;
          return context.parseData({
            ...entry,
            data: {
              ...data,
              title: labels.get(entry.id) ?? data.title ?? titleFromSlug(entry.id),
              lastUpdated: data.lastUpdated ?? lastCommit(file),
            } as never,
          });
        },
      }),
  };
};
