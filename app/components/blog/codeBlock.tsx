import BlogCodeEmbedFrame from "@/app/components/blogCodeEmbedFrame";
import { BLOG_EMBED_DEFAULT_TITLE } from "@/app/utils/constants/common.constant";
import { BuildBlogEmbedDocument } from "@/app/utils/helpers/blogEmbed";
import { HasRichTextContent, SanitizeRichText } from "@/app/utils/helpers/sanitizeHtml";
import type { SectionSchema } from "@/types/type";

type CodeBlockProps = {
  heading: string;
  intro: string;
  code: string;
  outro: string;
};

const RICH_TEXT_CLASS_NAME = "skyphr-blog-rich-text font-inter text-base text-(--text-secondary-color) lg:text-lg xl:text-xl";

// A paragraph, live HTML (a calculator, a widget, an embed), then a paragraph. The code runs, but only inside a
// sandboxed iframe with its own opaque origin (BlogCodeEmbedFrame), never in the blog page itself, so it can't read
// or change the page, its cookies or storage, redirect it or send data anywhere.
// Both paragraphs are CMS rich text, sanitized like the Text Section.
export const UIComponent = ({ heading, intro, code, outro }: CodeBlockProps) => {
  const safeIntro = SanitizeRichText(intro);
  const safeOutro = SanitizeRichText(outro);
  const codeText = typeof code === "string" ? code.trim() : "";

  if (!codeText && !HasRichTextContent(safeIntro) && !HasRichTextContent(safeOutro)) return null;

  return (
    <section className="mx-auto flex w-full flex-col gap-5">
      {heading && (
        <h2 className="font-instrument-sans text-2xl font-bold tracking-tight text-(--text-main-color) md:text-3xl">
          {heading}
        </h2>
      )}

      {HasRichTextContent(safeIntro) && (
        <div className={RICH_TEXT_CLASS_NAME} dangerouslySetInnerHTML={{ __html: safeIntro }} />
      )}

      {codeText && (
        <BlogCodeEmbedFrame srcDoc={BuildBlogEmbedDocument(codeText)} title={heading || BLOG_EMBED_DEFAULT_TITLE} />
      )}

      {HasRichTextContent(safeOutro) && (
        <div className={RICH_TEXT_CLASS_NAME} dangerouslySetInnerHTML={{ __html: safeOutro }} />
      )}
    </section>
  );
};

export const Schema: SectionSchema = {
  heading: { type: "STRING", required: false },
  // Paragraph shown above the code
  intro: { type: "RICH_TEXT", required: false },
  // HTML with its own <style> / <script>: it runs in a sandboxed iframe, isolated from the blog page
  code: { type: "TEXTAREA", required: true },
  // Paragraph shown below the code
  outro: { type: "RICH_TEXT", required: false },
};
