import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { FaqHeroSectionInterface } from "@/app/utils/interface/section.interface";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

// Plain hero like /services, /hire and /sitemap: the page's only <h1> and a one-line description, no animation
function FaqHeroSection({ data, classNames }: FaqHeroSectionInterface) {
  return (
    <div
      className={twMerge(
        "w-full h-auto bg-(--root-white-color) px-4 pt-30 pb-10 md:pt-42 md:pb-12 xl:pt-55 xl:pb-14",
        classNames,
      )}>
      <div className="skyphr-container px-0!">
        <div className="max-w-4xl">
          <h1 className="pt-4 font-instrument-sans text-4xl font-bold tracking-tight text-(--text-main-color) md:text-5xl xl:text-6xl">
            {data.header.title.map((titleRow, rowIndex) => (
              <Fragment key={rowIndex}>
                <span className={twMerge("block", MOBILE_TITLE_FLOW.ROW)}>
                  {/* The trailing " " keeps real word spaces in the HTML */}
                  {titleRow.map((chunk, index) => (
                    <Fragment key={index}>
                      <span
                        className={twMerge(
                          chunk.variant === "italic" &&
                            "font-playfair-display italic font-semibold text-(--cta-button-background)",
                          chunk.variant === "italic" && MOBILE_TITLE_FLOW.ITALIC_SPACE,
                          chunk.classNames,
                        )}>
                        {chunk.text.trim()}
                      </span>{" "}
                    </Fragment>
                  ))}
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          {data.header.description?.map((description, index) => (
            <p
              key={index}
              className="max-w-2xl pt-5 font-instrument-sans text-base font-medium leading-7 text-(--text-secondary-color) md:text-lg">
              {description.map((chunk) => chunk.text).join(" ")}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FaqHeroSection;
