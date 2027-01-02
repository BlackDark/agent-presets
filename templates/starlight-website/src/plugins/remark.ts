import { relative, resolve } from "node:path";
import type { Nodes, Parent, Root } from "mdast";
import { pageUrl } from "../pages.ts";
import { translateSource } from "./source.ts";

/**
 * Attribute lists from Python-Markdown (attr_list): `{ #anchor }`,
 * `{ .class width="260" }` after a link, image or heading, or at the end of
 * a paragraph.
 */
const ATTRIBUTES = String.raw`\{:?((?:\s*(?:[#.][\w-]+|[\w-]+="[^"]*"))+)\s*\}`;
const LEADING = new RegExp(`^${ATTRIBUTES}`);
const TRAILING_HEADING = new RegExp(String.raw`\s*${ATTRIBUTES}\s*$`);
const TRAILING_LINE = new RegExp(String.raw`(?:^|\n)\s*${ATTRIBUTES}\s*$`);

export const parseAttributes = (list: string) => {
  const tokens = [...list.matchAll(/([#.])([\w-]+)|([\w-]+)="([^"]*)"/g)];
  const classes = tokens.filter((token) => token[1] === ".").map((token) => token[2]);
  return Object.fromEntries([
    ...(classes.length ? [["className", classes]] : []),
    ...tokens
      .filter((token) => token[1] !== ".")
      .map((token) => (token[1] === "#" ? ["id", token[2]] : [token[3], token[4]])),
  ]);
};

const addProperties = (node: Nodes, list: string) => {
  const data = (node.data ?? {}) as { hProperties?: object };
  node.data = { ...data, hProperties: { ...data.hProperties, ...parseAttributes(list) } } as never;
};

const INLINE_TARGETS = ["link", "linkReference", "image", "imageReference"];

const inline = (parent: Parent) =>
  parent.children.forEach((child, at) => {
    const previous = parent.children[at - 1] as Nodes | undefined;
    if (child.type !== "text" || !previous || !INLINE_TARGETS.includes(previous.type)) return;
    const text = child as { value: string };
    const match = text.value.match(LEADING);
    if (!match) return;
    addProperties(previous, match[1] ?? "");
    text.value = text.value.slice(match[0].length);
  });

const trailing = (node: Parent & Nodes) => {
  const last = node.children.at(-1);
  if (last?.type !== "text") return;
  const pattern = node.type === "heading" ? TRAILING_HEADING : TRAILING_LINE;
  const match = (last as { value: string }).value.match(pattern);
  if (!match) return;
  addProperties(node, match[1] ?? "");
  (last as { value: string }).value = (last as { value: string }).value.slice(0, match.index);
};

const visit = (node: Nodes, page: string) => {
  if (node.type === "link" || node.type === "definition") node.url = pageUrl(node.url, page);
  if (!("children" in node)) return;
  inline(node);
  if (node.type === "heading" || node.type === "paragraph") trailing(node);
  node.children.forEach((child) => visit(child, page));
};

/** Translates the source before parsing, then walks the tree. */
export function remarkPythonMarkdown(this: unknown) {
  const processor = this as { parser?: (source: string, file: unknown) => Root };
  const parse = processor.parser;
  if (!parse) throw new Error("remarkPythonMarkdown: register after remark-parse");
  processor.parser = (source, file) => parse(translateSource(source), file);
  return (tree: Root, file: { path: string }) =>
    visit(tree, relative(resolve("../docs"), file.path));
}
