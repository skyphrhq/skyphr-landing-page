import BlogComparisonTable from "@/app/components/blogComparisonTable";
import { ParseBlogTable } from "@/app/utils/helpers/blogContent";
import type { SectionSchema } from "@/types/type";

type ComparisonTableProps = {
  heading: string;
  table: string;
};

export const UIComponent = ({ heading, table }: ComparisonTableProps) => {
  if (!ParseBlogTable(table ?? "").length) return null;

  return (
    <section className="mx-auto w-full">
      {heading && (
        <h2 className="font-instrument-sans text-2xl font-bold tracking-tight text-(--text-main-color) md:text-3xl pb-4">
          {heading}
        </h2>
      )}

      <BlogComparisonTable table={table} />
    </section>
  );
};

export const Schema: SectionSchema = {
  heading: { type: "STRING", required: false },
  // One row per line, first row = column headings; separate cells with tabs (paste from Docs / Word) or "|"
  table: { type: "TEXTAREA", required: true },
};
