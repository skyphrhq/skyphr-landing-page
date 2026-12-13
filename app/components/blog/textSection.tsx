import BlogComparisonTable from "@/app/components/blogComparisonTable";
import { HasRichTextContent, SanitizeRichText } from "@/app/utils/helpers/sanitizeHtml";
import type { SectionSchema } from "@/types/type";
import { twMerge } from "tailwind-merge";

type TextSectionProps = {
  heading: string;
  content: string;
  table?: string;
  textAfterTable?: string;
};

const RICH_TEXT_CLASS_NAME = "skyphr-blog-rich-text font-inter text-base text-(--text-secondary-color) lg:text-lg xl:text-xl";

export const UIComponent = ({ heading, content, table, textAfterTable }: TextSectionProps) => {
  const safeTextAfterTable = SanitizeRichText(textAfterTable);

  return (
    <section className="mx-auto w-full">
      {heading && (
        <h2 className="font-instrument-sans text-2xl font-bold tracking-tight text-(--text-main-color) md:text-3xl pb-4">
          {heading}
        </h2>
      )}

      {/* skyphr-blog-rich-text (app/styles/blogRichText.css) restores paragraph spacing, empty lines, lists etc.
          The CMS HTML always goes through SanitizeRichText first, so the JSON can't inject scripts or markup */}
      <div className={RICH_TEXT_CLASS_NAME} dangerouslySetInnerHTML={{ __html: SanitizeRichText(content) }} />

      {/* Optional comparison table under the text; renders nothing when the field is empty */}
      {table && <BlogComparisonTable table={table} className="mt-6" />}

      {/* Optional text after the table, sanitized like the main text; skipped when empty (the editor saves "<p></p>") */}
      {HasRichTextContent(safeTextAfterTable) && (
        <div className={twMerge(RICH_TEXT_CLASS_NAME, "mt-6")} dangerouslySetInnerHTML={{ __html: safeTextAfterTable }} />
      )}
    </section>
  );
};

export const Schema: SectionSchema = {
  heading: { type: "STRING", required: false },
  content: { type: "RICH_TEXT", required: true },
  // Optional table shown after the text. One row per line, first row = column headings, first column = row labels;
  // separate cells with tabs (paste from Docs / Word) or "|"
  table: { type: "TEXTAREA", required: false },
  // Optional text shown after the table
  textAfterTable: { type: "RICH_TEXT", required: false },
};
