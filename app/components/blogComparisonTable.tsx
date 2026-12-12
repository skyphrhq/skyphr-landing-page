import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { ParseBlogTable } from "@/app/utils/helpers/blogContent";
import { BlogComparisonTableInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// The table a blog block's TEXTAREA holds (one row per line, cells split by tabs or "|", first row = header,
// first column = row labels). Used by the Comparison Table block and the optional table under a Text Section.
// Cells render as React text, so table text from the CMS can't add markup.
function BlogComparisonTable({ table, className }: BlogComparisonTableInterface) {
  const [headerRow, ...bodyRows] = ParseBlogTable(typeof table === "string" ? table : "");

  if (!headerRow) return null;

  return (
    // Scrolls sideways on small screens instead of squashing the columns
    <div className={twMerge("w-full overflow-x-auto border border-(--border-color)", COMMON_BORDER_RADIUS, className)}>
      <table className="w-full min-w-xl border-collapse text-left font-inter text-sm md:text-base">
        <thead className="bg-(--about-us-card-bg)">
          <tr>
            {headerRow.map((cell, index) => (
              <th
                key={index}
                scope="col"
                className="px-4 py-3 md:px-5 md:py-4 font-instrument-sans font-bold text-(--text-main-color)">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-(--border-color)">
              {/* The first column names what each row compares, so it's the row's header */}
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cellIndex}
                    scope="row"
                    className="px-4 py-3 md:px-5 md:py-4 font-semibold text-(--text-main-color) align-top">
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex} className="px-4 py-3 md:px-5 md:py-4 text-(--text-secondary-color) align-top">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BlogComparisonTable;
