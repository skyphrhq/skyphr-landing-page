import { COMMON_SECTION_TITLE_FONT_SIZE } from "@/app/utils/constants/common.constant";
import { CaseStudySectionHeaderInterface } from "@/app/utils/interface/common.interface";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

// Case study sections use a left-aligned header, so CommonSectionHeader (centred display size) isn't reused here
function CaseStudySectionHeader({
  header,
  className,
  headerParentClass,
  descriptionClass,
  isSingleHeading = true,
  h2ParentClass,
}: CaseStudySectionHeaderInterface) {
  const TitleRow = isSingleHeading ? "span" : "h2";

  const titleRows = header?.title?.map((titleRow, rowIndex) => (
    <TitleRow
      className={twMerge(
        "flex flex-wrap items-center justify-center gap-2 lg:gap-4 font-instrument-sans text-(--text-main-color) font-bold",
        COMMON_SECTION_TITLE_FONT_SIZE,
        headerParentClass,
      )}
      key={rowIndex}>
      {titleRow?.map((chunk, index) => {
        // The trailing " " is invisible between flex items but keeps real word spaces in the HTML for SEO
        return (
          <Fragment key={index}>
            <span
              className={twMerge(
                "font-instrument-sans reveal-text-animation",
                chunk?.variant === "italic" &&
                  "italic! font-bold! font-playfair-display text-(--cta-button-background) px-[0.2em] -mx-[0.2em]",
                chunk?.variant === "brand" && "font-bold! font-playfair-display text-(--cta-button-background)",
                chunk?.classNames,
              )}>
              {chunk.text.trim()}
            </span>{" "}
          </Fragment>
        );
      })}
    </TitleRow>
  ));

  return (
    <div className={twMerge("skyphr-container pb-7! md:pb-15!", className)}>
      {isSingleHeading ? (
        <h2 className={twMerge("flex flex-col items-center", h2ParentClass)}>{titleRows}</h2>
      ) : (
        titleRows
      )}
      {header?.description?.length !== 0 && (
        <div className="w-full flex flex-col items-start justify-start gap-5 pt-4">
          {" "}
          {header?.description?.map((description, index) => (
            <p
              className={twMerge(
                "max-w-2xl text-pretty text-center mx-auto text-sm sm:text-base lg:text-lg xl:text-xl reveal-text-animation",
                descriptionClass,
              )}
              key={index}>
              {description?.map((chunk, chunkIndex) => {
                return (
                  <span className={twMerge(chunk?.classNames)} key={chunkIndex}>
                    {chunk.text}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default CaseStudySectionHeader;
