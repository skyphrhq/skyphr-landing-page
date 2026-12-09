// Builds the document a blog Code Block renders in its sandboxed iframe (app/components/blogCodeEmbedFrame.tsx).
// The CMS code (HTML + inline <script>/<style>) runs as written, but inside an iframe with `sandbox` and no
// `allow-same-origin`, so it gets an opaque origin: no access to the blog page, its DOM, cookies or storage.
// The CSP below also stops it from loading outside scripts or sending data anywhere (fetch, beacons, form posts).
// No dependencies and no DOM: the CMS bundles the blog blocks (and so this file) on its own, outside Next.

// The message the embed sends its parent with its content height; the frame only trusts it from its own iframe
export const BLOG_EMBED_HEIGHT_MESSAGE = "skyphr-blog-embed-height";

// The frame sends this once it listens, since the embed may report its height before the page has hydrated
export const BLOG_EMBED_HEIGHT_REQUEST = "skyphr-blog-embed-height-request";

const EMBED_CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  // Inline only: the embed's own <script> and <style>, never a script from another site
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  "img-src https: data:",
  "font-src https: data:",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
].join("; ");

// Sends the body height on load and whenever the content changes size (e.g. a calculator's result line grows)
const HEIGHT_REPORTER_SCRIPT = `(function () {
  var last = 0;
  function report() {
    var height = Math.ceil(document.body.getBoundingClientRect().height);
    if (height === last) return;
    last = height;
    parent.postMessage({ type: "${BLOG_EMBED_HEIGHT_MESSAGE}", height: height }, "*");
  }
  window.addEventListener("message", function (event) {
    if (event.source !== parent || event.data !== "${BLOG_EMBED_HEIGHT_REQUEST}") return;
    last = 0;
    report();
  });
  if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
  window.addEventListener("load", report);
  report();
})();`;

export const BuildBlogEmbedDocument = (code: string) =>
  [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    `<meta http-equiv="Content-Security-Policy" content="${EMBED_CONTENT_SECURITY_POLICY}">`,
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    // Links open in a new tab; the sandbox never lets the embed navigate the blog page itself
    '<base target="_blank">',
    // flow-root keeps the children's margins inside the body, so the measured height includes them
    "<style>html,body{margin:0;padding:0;background:transparent}body{display:flow-root;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:16px;line-height:1.5}</style>",
    "</head>",
    "<body>",
    code,
    `<script>${HEIGHT_REPORTER_SCRIPT}</script>`,
    "</body>",
    "</html>",
  ].join("\n");
