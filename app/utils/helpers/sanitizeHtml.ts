// Allowlist sanitizer for the HTML that the blog CMS saves from a RICH_TEXT field (data/blogs/<slug>.json), run before
// anything is rendered with dangerouslySetInnerHTML. The input is never patched: it is tokenized and a new string is
// built from allowed tags and attributes only, with every text and attribute value escaped again. Whatever the JSON
// holds (<script>, <iframe>, <img onerror>, javascript: links, style, a stray </div>), the output can only be the
// formatting the CMS editor offers, closed in order, so it never runs code or breaks out of its container.
// No dependencies and no DOM: the CMS bundles the blog blocks (and so this file) on its own, outside Next.

// Everything the CMS rich text editor can output (see app/styles/blogRichText.css), plus a few harmless inline tags
const ALLOWED_TAGS = new Set([
  "a",
  "b",
  "blockquote",
  "br",
  "code",
  "del",
  "em",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "li",
  "ol",
  "p",
  "pre",
  "s",
  "strong",
  "sub",
  "sup",
  "u",
  "ul",
]);

const VOID_TAGS = new Set(["br", "hr"]);

// Opening one of these while a <p> is open makes the browser close that <p> itself, so it's closed here first
const CLOSES_PARAGRAPH_TAGS = new Set(["blockquote", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "ol", "p", "pre", "ul"]);

const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

// Dropped together with everything inside them, not just the tag
const DROP_WITH_CONTENT_TAGS = new Set([
  "embed",
  "frame",
  "frameset",
  "head",
  "iframe",
  "math",
  "noembed",
  "noframes",
  "noscript",
  "object",
  "plaintext",
  "script",
  "select",
  "style",
  "svg",
  "template",
  "textarea",
  "title",
  "xmp",
]);

const ALLOWED_LINK_PROTOCOLS = new Set(["http", "https", "mailto", "tel"]);

const ALLOWED_LINK_RELS = new Set(["external", "nofollow", "noopener", "noreferrer", "sponsored", "ugc"]);

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  apos: "'",
  colon: ":",
  gt: ">",
  lt: "<",
  nbsp: " ",
  newline: "\n",
  quot: '"',
  tab: "\t",
};

type ParsedTag = {
  name: string;
  isClosing: boolean;
  attributes: Record<string, string>;
  end: number;
};

// Comments, <!DOCTYPE> and <?...?> are dropped; `end` is where the text after them starts
type SkippedMarkup = { name: null; end: number };

const EscapeText = (value: string) =>
  value
    // Keeps entities the editor already wrote (&amp; &nbsp; &#39;); a bare "&" is escaped
    .replace(/&(?!(?:#\d{1,7}|#x[0-9a-f]{1,6}|[a-z][a-z0-9]{1,31});)/gi, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const EscapeAttribute = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The value the browser would read from the attribute. Entities not listed stay as literal text, and since the output
// escapes every "&" again, the browser then reads them as literal text too, never as the character they stand for.
const DecodeEntities = (value: string) =>
  value.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);?/gi, (match, entity: string) => {
    if (entity[0] === "#") {
      const codePoint = entity[1] === "x" || entity[1] === "X" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      return codePoint > 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : "";
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });

// http(s), mailto, tel and relative links only. Browsers ignore tabs, newlines and control characters inside a URL
// ("java\tscript:"), so they're removed before the protocol is read.
const IsSafeHref = (href: string) => {
  const compact = href.replace(/[\u0000- \u007f-\u009f]/g, "");
  const protocol = compact.match(/^([a-z][a-z0-9+.-]*):/i)?.[1];
  return !protocol || ALLOWED_LINK_PROTOCOLS.has(protocol.toLowerCase());
};

const IsWhitespace = (char: string | undefined) => char === " " || char === "\t" || char === "\n" || char === "\r" || char === "\f";

// Reads the tag that starts at `start` (a "<"). Returns null when the "<" doesn't start a tag, so it's kept as text.
const ReadTag = (html: string, start: number): ParsedTag | SkippedMarkup | null => {
  if (html.startsWith("<!--", start)) {
    const commentEnd = html.indexOf("-->", start + 4);
    return { name: null, end: commentEnd === -1 ? html.length : commentEnd + 3 };
  }
  if (html[start + 1] === "!" || html[start + 1] === "?") {
    const declarationEnd = html.indexOf(">", start);
    return { name: null, end: declarationEnd === -1 ? html.length : declarationEnd + 1 };
  }

  let index = start + 1;
  const isClosing = html[index] === "/";
  if (isClosing) index++;

  const nameMatch = /^[a-z][a-z0-9-]*/i.exec(html.slice(index, index + 64));
  if (!nameMatch) return null;
  const name = nameMatch[0].toLowerCase();
  index += nameMatch[0].length;

  const attributes: Record<string, string> = {};
  while (index < html.length) {
    while (IsWhitespace(html[index]) || html[index] === "/") index++;
    if (index >= html.length) break;
    if (html[index] === ">") return { name, isClosing, attributes, end: index + 1 };

    const nameStart = index;
    while (index < html.length && !IsWhitespace(html[index]) && !"/>=".includes(html[index])) index++;
    // A lone "=" is skipped so it can't stall the loop
    const attributeName = html.slice(nameStart, index).toLowerCase() || (index++, "");

    while (IsWhitespace(html[index])) index++;
    let attributeValue = "";
    if (html[index] === "=") {
      index++;
      while (IsWhitespace(html[index])) index++;
      const quote = html[index];
      if (quote === '"' || quote === "'") {
        const valueEnd = html.indexOf(quote, index + 1);
        attributeValue = html.slice(index + 1, valueEnd === -1 ? html.length : valueEnd);
        index = valueEnd === -1 ? html.length : valueEnd + 1;
      } else {
        const valueStart = index;
        while (index < html.length && !IsWhitespace(html[index]) && html[index] !== ">") index++;
        attributeValue = html.slice(valueStart, index);
      }
    }
    if (attributeName && !(attributeName in attributes)) attributes[attributeName] = DecodeEntities(attributeValue);
  }

  // The tag never closes: the browser would drop the rest of the input, so it's dropped here too
  return { name: null, end: html.length };
};

// Only the attributes each tag needs; anything else (on*, style, class, id, src, data-*) is dropped
const BuildAttributes = (name: string, attributes: Record<string, string>) => {
  const output: string[] = [];

  if (name === "a") {
    const href = attributes.href?.trim();
    if (href && IsSafeHref(href)) output.push(`href="${EscapeAttribute(href)}"`);

    const target = attributes.target?.trim().toLowerCase();
    const rels = new Set((attributes.rel ?? "").toLowerCase().split(/\s+/).filter((rel) => ALLOWED_LINK_RELS.has(rel)));
    if (target === "_blank") {
      // A new tab must never get a handle on this page
      rels.add("noopener");
      rels.add("noreferrer");
      output.push('target="_blank"');
    }
    if (rels.size) output.push(`rel="${[...rels].join(" ")}"`);

    if (attributes.title) output.push(`title="${EscapeAttribute(attributes.title)}"`);
  }

  if (name === "ol" && /^\d{1,6}$/.test(attributes.start ?? "")) output.push(`start="${attributes.start}"`);

  return output.length ? ` ${output.join(" ")}` : "";
};

// Every link gets a title (SEO audits flag links without one): a link the CMS saved without a title gets its visible
// text. Runs on the sanitized output, where links never nest and text is already escaped, so only quotes need escaping.
const AddMissingLinkTitles = (html: string) =>
  html.replace(/<a((?: [^>]*)?)>([\s\S]*?)<\/a>/g, (link, attributes: string, inner: string) => {
    if (/ title="/.test(attributes)) return link;
    const text = inner.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().replace(/"/g, "&quot;");
    return text ? `<a${attributes} title="${text}">${inner}</a>` : link;
  });

export const SanitizeRichText = (html: unknown): string => {
  if (typeof html !== "string" || !html) return "";

  const output: string[] = [];
  const openTags: string[] = [];

  // Closes every open tag down to and including the last `name`
  const closeThrough = (name: string) => {
    const position = openTags.lastIndexOf(name);
    if (position === -1) return;
    while (openTags.length > position) output.push(`</${openTags.pop()}>`);
  };

  let index = 0;
  while (index < html.length) {
    const tagStart = html.indexOf("<", index);
    if (tagStart === -1) {
      output.push(EscapeText(html.slice(index)));
      break;
    }
    output.push(EscapeText(html.slice(index, tagStart)));

    const tag = ReadTag(html, tagStart);
    if (!tag) {
      output.push("&lt;");
      index = tagStart + 1;
      continue;
    }
    index = tag.end;
    if (tag.name === null) continue;

    if (DROP_WITH_CONTENT_TAGS.has(tag.name)) {
      if (tag.isClosing) continue;
      const closingTag = html.toLowerCase().indexOf(`</${tag.name}`, index);
      const closingTagEnd = closingTag === -1 ? -1 : html.indexOf(">", closingTag);
      index = closingTagEnd === -1 ? html.length : closingTagEnd + 1;
      continue;
    }

    // Unknown tags (div, span, img, form, ...) are dropped; their text stays
    if (!ALLOWED_TAGS.has(tag.name)) continue;

    if (tag.isClosing) {
      closeThrough(tag.name);
      continue;
    }

    // Close what the browser would close on its own, so every closing tag written below matches an open one and
    // nothing can close an element outside this HTML
    if (CLOSES_PARAGRAPH_TAGS.has(tag.name)) closeThrough("p");
    if (HEADING_TAGS.has(tag.name)) HEADING_TAGS.forEach(closeThrough);
    if (tag.name === "a") closeThrough("a");
    if (tag.name === "li") {
      const listPosition = Math.max(openTags.lastIndexOf("ul"), openTags.lastIndexOf("ol"));
      if (openTags.lastIndexOf("li") > listPosition) closeThrough("li");
    }

    output.push(`<${tag.name}${BuildAttributes(tag.name, tag.attributes)}>`);
    if (!VOID_TAGS.has(tag.name)) openTags.push(tag.name);
  }

  while (openTags.length) output.push(`</${openTags.pop()}>`);

  return AddMissingLinkTitles(output.join(""));
};

// True when sanitized rich text shows any text (the editor saves an emptied field as "<p></p>")
export const HasRichTextContent = (html: string) => html.replace(/<[^>]*>|&nbsp;|&#160;|\s/gi, "") !== "";
