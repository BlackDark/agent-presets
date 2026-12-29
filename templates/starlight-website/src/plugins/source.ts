/**
 * Python-Markdown spellings that CommonMark does not know are translated
 * before parsing: `!!! note "…"` becomes an aside (`:::note[…]`), `???` blocks
 * become <details>, and Markdown inside <div markdown> stays Markdown.
 */

/** Python-Markdown types → Starlight asides */
const ASIDES: Record<string, string> = {
  note: "note",
  tip: "tip",
  warning: "caution",
  danger: "danger",
};

const BLOCK = /^( *)(!!!|\?\?\?\+?) +([a-z]+)(?: +"(.*)")? *$/;
const LIST_ITEM = /^ *(?:(?:[-*+]|\d+[.)]) +)+/;
const FENCE = /^ *(?:(?:[-*+]|\d+[.)]) +)*(`{3,}|~{3,})/;

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const indentOf = (line: string) => line.length - line.trimStart().length;

/** Lines at the start that belong to the block with this indentation (no trailing blank lines). */
const bodyLength = (lines: string[], indent: number) => {
  const end = lines.findIndex((line) => line.trim() !== "" && indentOf(line) < indent);
  const body = lines.slice(0, end === -1 ? lines.length : end);
  return body.findLastIndex((line) => line.trim() !== "") + 1;
};

const wrap = (marker: string, type: string, title: string | undefined, body: string[]) => {
  if (marker === "!!!") {
    const aside = ASIDES[type];
    if (!aside) throw new Error(`!!! ${type}: unknown type (${Object.keys(ASIDES).join(", ")})`);
    const nested = body.map((line) => line.match(/^ *(:{3,})/)?.[1]?.length ?? 2);
    const colons = ":".repeat(Math.max(2, ...nested) + 1); // an outer aside needs more colons than an inner one
    return [`${colons}${aside}${title ? `[${title}]` : ""}`, ...body, colons];
  }
  const open = marker.endsWith("+") ? "<details open>" : "<details>";
  return [open, `<summary>${escapeHtml(title ?? type)}</summary>`, "", ...body, "", "</details>"];
};

/** The open code fence after this line, "" outside one. */
const fenceAfter = (line: string, fence: string) => {
  const marker = line.match(FENCE)?.[1];
  if (!marker) return fence;
  if (!fence) return marker;
  return marker.startsWith(fence) && line.trim() === marker ? "" : fence;
};

/** `lists`: for each enclosing list item, the column where its text starts. */
type Position = { fence: string; lists: number[] };
const START: Position = { fence: "", lists: [] };

/** Position after this line, and whether the line is code (fenced or indented), which is never translated. */
const scan = (line: string, { fence: open, lists: outer }: Position): Position & { code: boolean } => {
  if (line.trim() === "") return { fence: open, lists: outer, code: open !== "" };
  const lists = outer.filter((column) => column <= indentOf(line));
  // A fence ends with its list item, even unclosed
  const fence = lists.length < outer.length ? "" : open;
  if (fence) return { fence: fenceAfter(line, fence), lists, code: true };
  if (indentOf(line) >= (lists.at(-1) ?? 0) + 4) return { fence, lists, code: true };
  const opened = fenceAfter(line, "");
  const item = line.match(LIST_ITEM)?.[0].length;
  return { fence: opened, lists: item ? [...lists, item] : lists, code: opened !== "" };
};

const admonitions = (lines: string[]): string[] =>
  lines.reduce(
    (done, line, at) => {
      if (at < done.next) return done;
      const { code, ...position } = scan(line, done);
      const block = code ? null : line.match(BLOCK);
      if (!block) return { out: [...done.out, line], ...position, next: at + 1 };
      const [, indent = "", marker = "", type = "", title] = block;
      const rest = lines.slice(at + 1);
      const length = bodyLength(rest, indent.length + 4);
      const body = admonitions(rest.slice(0, length).map((text) => text.slice(indent.length + 4)));
      const wrapped = wrap(marker, type, title, body).map((text) => (text ? indent + text : ""));
      return { out: [...done.out, ...wrapped], ...position, next: at + 1 + length };
    },
    { out: [] as string[], ...START, next: 0 },
  ).out;

const ATTRIBUTE = String.raw` +[^\s=>"']+(?:=(?:"[^"]*"|'[^']*'))?`;
const OPEN_MARKDOWN = new RegExp(
  String.raw`^( *<\w+(?:${ATTRIBUTE})*?) +markdown(?:="1"|='1')?((?:${ATTRIBUTE})*>) *$`,
);

const htmlLine = (line: string) => {
  if (OPEN_MARKDOWN.test(line)) return [line.replace(OPEN_MARKDOWN, "$1$2"), ""];
  return /^ *<\/div> *$/.test(line) ? ["", line] : [line];
};

/** <div markdown>: blank lines around the content, so CommonMark reads it as Markdown. */
const markdownInHtml = (lines: string[]) =>
  lines.reduce(
    (done, line) => {
      const { code, ...position } = scan(line, done);
      return { out: [...done.out, ...(code ? [line] : htmlLine(line))], ...position };
    },
    { out: [] as string[], ...START },
  ).out;

export const translateSource = (source: string) =>
  markdownInHtml(admonitions(source.split(/\r?\n/))).join("\n");
