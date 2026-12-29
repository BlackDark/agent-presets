import { posix } from "node:path";

/** Page id of a file under docs/: `install.md` → `install`, `guides/index.md` → `guides`. */
export const pageId = (file: string) => file.replace(/(?:\/index)?\.md$/, "");

/** `[text](page.md#anchor)` in `from` (path under docs/) → relative URL of the built page. */
export const pageUrl = (url: string, from: string) => {
  const [, path, suffix] = url.match(/^(?![a-z][a-z0-9+.-]*:|\/)([^#?]+\.md)([?#].*)?$/i) ?? [];
  if (!path) return url;
  const target = `${pageId(posix.join(posix.dirname(from), path))}.html`;
  return posix.relative(posix.dirname(pageId(from)), target) + (suffix ?? "");
};
