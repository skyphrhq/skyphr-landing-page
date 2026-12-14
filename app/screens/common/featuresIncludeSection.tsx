"use client";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import {
  COMMON_BORDER_RADIUS,
  COMMON_SECTION_PADDING,
  COMMON_SECTION_TITLE_FONT_SIZE,
  MOBILE_TITLE_FLOW,
} from "@/app/utils/constants/common.constant";
import { FeaturesIncludeSectionProps } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { Fragment, useRef } from "react";
import { FaCheck } from "react-icons/fa6";
import { twMerge } from "tailwind-merge";

function FeaturesIncludeSection({ data, classNames }: FeaturesIncludeSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const titleElements = gsap.utils.toArray(".reveal-text-animation");
      const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom top",
      });
      gsap.fromTo(titleElements, titleAnimation.FROM, titleAnimation.TO);

      const revealElements = gsap.utils.toArray(".reveal-animation");
      const revealAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({
        trigger: containerRef.current,
        stagger: 0.05,
        start: "top 65%",
        end: "bottom top",
      });
      gsap.fromTo(revealElements, revealAnimation.FROM, revealAnimation.TO);
    },
    { scope: containerRef },
  );
  return (
    <section ref={containerRef} className={twMerge("w-full h-auto", COMMON_SECTION_PADDING, classNames)}>
      <div className="skyphr-container flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16 xl:gap-20">
        <div className="lg:sticky top-30 self-start w-full lg:w-1/2">
          {/* All title rows sit in one heading so crawlers read the full title, not one heading per row */}
          <div className="w-full xmd:max-w-[90%]">
            <h2 className={twMerge("flex flex-col items-start justify-start gap-2", MOBILE_TITLE_FLOW.HEADING)}>
              {data.header.title.map((titleRow, rowIndex) => (
                <Fragment key={rowIndex}>
                  <span
                    className={twMerge(
                      "flex flex-wrap items-center gap-2 font-instrument-sans font-bold leading-tight text-(--text-main-color)",
                      COMMON_SECTION_TITLE_FONT_SIZE,
                      MOBILE_TITLE_FLOW.ROW,
                    )}>
                    {/* The trailing " " is invisible between flex items but keeps real word spaces in the HTML for SEO */}
                    {titleRow.map((chunk, index) => (
                      <Fragment key={index}>
                        <span
                          className={twMerge(
                            "font-instrument-sans reveal-text-animation",
                            MOBILE_TITLE_FLOW.ANIMATED_CHUNK,
                            chunk.variant === "italic" &&
                              "italic! font-bold! font-playfair-display text-(--cta-button-background)",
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
            </h2>

            <div className="flex flex-col items-start justify-start gap-2">
              {data.header.description?.map((description, index) => (
                <p
                  className="mt-5 max-w-140 font-instrument-sans text-base leading-7 text-(--text-secondary-color) md:text-lg"
                  key={index}>
                  {description.map((chunk, chunkIndex) => (
                    <span className={twMerge(chunk.classNames)} key={chunkIndex}>
                      {chunk.text}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="grow w-full lg:w-1/2">
          {data.features && (
            <div
              className={twMerge(
                "border border-(--border-color) bg-(--root-white-color) p-4 md:p-6 w-full lg:w-[60%] xl:w-[50%]",
                COMMON_BORDER_RADIUS,
              )}>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.features.map((feature) => (
                  <li
                    key={feature}
                    className={twMerge(
                      "flex min-h-15 items-center gap-3 border border-(--border-color) bg-(--active-hover-link-bg) px-4 py-3 reveal-animation",
                      COMMON_BORDER_RADIUS,
                    )}>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-(--root-white-color) text-(--cta-button-background)">
                      <FaCheck aria-hidden="true" className="size-3" />
                    </span>

                    <span className="font-instrument-sans text-sm font-semibold leading-5 text-(--text-main-color) md:text-base">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data?.items && (
            <div className="grid grid-cols-1 gap-4">
              {data.items.map((item) => (
                <div key={item.title} className="reveal-animation">
                  <div
                    className={twMerge(
                      "group h-full border border-(--border-color) bg-(--root-white-color) p-5 transition-transform duration-300 hover:-translate-y-1",
                      COMMON_BORDER_RADIUS,
                    )}>
                    {/* <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="flex size-10 items-center justify-center rounded-full border border-(--border-color) bg-(--active-hover-link-bg) font-instrument-sans text-xs font-bold text-(--text-main-color)">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div> */}

                    <h3 className="font-instrument-sans text-lg font-bold text-(--text-main-color) md:text-xl">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mt-3 font-instrument-sans text-sm leading-6 text-(--text-secondary-color) md:text-base md:leading-7">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FeaturesIncludeSection;
