"use client";
import { COMMON_SECTION_TITLE_FONT_SIZE, MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { CommonSectionHeaderInterface } from "@/app/utils/interface/common.interface";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

function CommonSectionHeader({
  header,
  className,
  headerParentClass,
  descriptionClass,
  isSingleHeading = true,
  h2ParentClass,
}: CommonSectionHeaderInterface) {
  // Each title row is its own <h2> by default; with isSingleHeading the rows become lines of one <h2>
  const TitleRow = isSingleHeading ? "span" : "h2";
  // Below md a single heading flows as one sentence: rows go inline so words wrap naturally instead of stacking per row

  const titleRows = header?.title?.map((titleRow, rowIndex) => (
    <TitleRow
      className={twMerge(
        "flex flex-wrap items-center justify-center gap-2 lg:gap-4 font-instrument-sans text-(--text-main-color) font-bold",
        COMMON_SECTION_TITLE_FONT_SIZE,
        isSingleHeading && [MOBILE_TITLE_FLOW.ROW, "max-md:leading-tight"],
        headerParentClass,
      )}
      key={rowIndex}>
      {titleRow?.map((chunk, index) => {
        // The trailing " " is invisible between flex items but keeps real word spaces in the HTML for SEO
        return (
          <Fragment key={index}>
            <span
              className={twMerge(
                // inline-block (not inline) on mobile so the reveal animation's y transform still applies
                "font-instrument-sans reveal-text-animation",
                MOBILE_TITLE_FLOW.ANIMATED_CHUNK,
                chunk?.variant === "italic" &&
                  "italic! font-bold! font-playfair-display text-(--cta-button-background) px-[0.2em] -mx-[0.2em]",
                chunk?.variant === "italic" && MOBILE_TITLE_FLOW.ITALIC_SPACE_PADDED,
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
  // Keeps a word space between rows once they flow inline on mobile
  const flowingTitleRows = titleRows?.map((row, rowIndex) => (
    <Fragment key={rowIndex}>
      {row}{" "}
    </Fragment>
  ));

  return (
    <div className={twMerge("skyphr-container pb-7! md:pb-15!", className)}>
      {isSingleHeading ? (
        <h2 className={twMerge("flex flex-col items-center max-md:text-center", MOBILE_TITLE_FLOW.HEADING, h2ParentClass)}>
          {flowingTitleRows}
        </h2>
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

export default CommonSectionHeader;
