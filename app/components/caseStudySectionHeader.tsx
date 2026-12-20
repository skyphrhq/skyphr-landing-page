import { COMMON_SECTION_TITLE_FONT_SIZE, TITLE_TEXT_FLOW } from "@/app/utils/constants/common.constant";
import { CaseStudySectionHeaderInterface } from "@/app/utils/interface/common.interface";
import Link from "next/link";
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
  // Rows and chunks are inline text (TITLE_TEXT_FLOW), not flex items: a flex item is block-level, so innerText and text
  // extractors read the heading one word per line. The {" "} after each chunk and row is the visible word space
  const titleRows = header?.title?.map((titleRow, rowIndex) => (
    <Fragment key={rowIndex}>
      <TitleRow
        className={twMerge(
          "font-instrument-sans text-(--text-main-color) font-bold",
          COMMON_SECTION_TITLE_FONT_SIZE,
          isSingleHeading ? [TITLE_TEXT_FLOW.ROW, "max-md:leading-tight"] : TITLE_TEXT_FLOW.HEADING,
          headerParentClass,
        )}>
        {titleRow?.map((chunk, index) => (
          <Fragment key={index}>
            <span
              className={twMerge(
                "font-instrument-sans reveal-text-animation",
                TITLE_TEXT_FLOW.CHUNK,
                chunk?.variant === "italic" &&
                  "italic! font-bold! font-playfair-display text-(--cta-button-background) px-[0.2em] -ml-[0.2em]",
                chunk?.variant === "brand" && "font-bold! font-playfair-display text-(--cta-button-background)",
                chunk?.classNames,
              )}>
              {chunk.text.trim()}
            </span>{" "}
          </Fragment>
        ))}
      </TitleRow>{" "}
    </Fragment>
  ));

  return (
    <div className={twMerge("skyphr-container pb-7! md:pb-15!", className)}>
      {isSingleHeading ? (
        <h2 className={twMerge(TITLE_TEXT_FLOW.HEADING, COMMON_SECTION_TITLE_FONT_SIZE, h2ParentClass)}>{titleRows}</h2>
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
                return chunk?.href ? (
                  <Link
                    href={chunk.href}
                    title={chunk.text}
                    className={twMerge("font-semibold underline underline-offset-2", chunk?.classNames)}
                    key={chunkIndex}>
                    {chunk.text}
                  </Link>
                ) : (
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
