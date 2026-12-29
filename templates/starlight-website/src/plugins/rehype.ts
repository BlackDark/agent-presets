import type { Element, Nodes, Root } from "hast";

/** Same anchors as Zensical (Python-Markdown toc.slugify). */
export const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[^\x20-\x7e\s]/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[-\s]+/g, "-");

const textOf = (node: Nodes): string => {
  if (node.type === "text") return node.value;
  return "children" in node ? node.children.map(textOf).join("") : "";
};

const elements = (node: Nodes): Element[] => [
  ...(node.type === "element" ? [node] : []),
  ...("children" in node ? node.children.flatMap(elements) : []),
];

const unique = (slug: string, taken: Set<string>): string => {
  if (!taken.has(slug)) return slug;
  const [, stem = slug, number = "0"] = slug.match(/^(.*)_(\d+)$/) ?? [];
  return unique(`${stem}_${BigInt(number) + 1n}`, taken);
};

export const rehypeHeadingSlugs = () => (tree: Root) => {
  const all = elements(tree);
  // "" counts as taken: a heading without Latin letters gets `_1`, as in Python-Markdown
  const taken = new Set(["", ...all.flatMap((element) => element.properties.id ?? []).map(String)]);
  all
    .filter((element) => /^h[1-6]$/.test(element.tagName) && !element.properties.id)
    .forEach((heading) => {
      const id = unique(slugify(textOf(heading)), taken);
      taken.add(id);
      heading.properties.id = id;
    });
};
