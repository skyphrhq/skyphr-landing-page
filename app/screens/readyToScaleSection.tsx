"use client";
import CTAButton from "@/app/components/common/ctaButton";
import HeroBgAbstract from "@/app/components/heroBgAbstract";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import {
  COMMON_BORDER_RADIUS,
  COMMON_SECTION_PADDING,
  COMMON_SECTION_TITLE_FONT_SIZE,
  COMPACT_SECTION_HEADING_CLASS,
  MOBILE_TITLE_FLOW,
} from "@/app/utils/constants/common.constant";
import { ReadyToScaleSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { Fragment, useRef } from "react";
import { twMerge } from "tailwind-merge";

function ReadyToScaleSection({ data, classNames, headingSize = "DEFAULT" }: ReadyToScaleSectionInterface) {
  const animationContainer = useRef(null);
  useGSAP(
    () => {
      if (animationContainer.current) {
        const elements = gsap.utils.toArray(".reveal-text-animation");
        const { FROM, TO } = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: animationContainer.current });
        gsap.fromTo(elements, FROM, TO);
      }
    },
    { scope: animationContainer },
  );

  return (
    <div className={twMerge("w-full", COMMON_SECTION_PADDING, classNames)}>
      <div className="skyphr-container">
        <div
          className={twMerge(
            "w-full h-auto px-4 py-8 md:py-13 md:px-8 lg:px-10 lg:py-20 relative border border-(--border-color) bg-(--root-white-color) overflow-hidden flex flex-col items-center gap-10",
            COMMON_BORDER_RADIUS,
          )}>
          <HeroBgAbstract />
          <div
            ref={animationContainer}
            className="w-ful h-full relative z-20 flex flex-col items-center lg:max-w-4xl mx-auto justify-center">
            <div className="w-full h-auto flex flex-col items-center justify-center gap-5">
              {/* Below md the rows flow inline as one sentence, so the title wraps by word instead of stacking per row */}
              <div
                className={twMerge(
                  "flex flex-col items-center justify-center gap-2 lg:gap-4 max-md:text-center",
                  MOBILE_TITLE_FLOW.HEADING,
                )}>
                {data?.header?.title?.map((text, index) => (
                  <Fragment key={index}>
                    <h2
                      className={twMerge(
                        "reveal-text-animation font-instrument-sans text-center font-bold tracking-tight text-(--text-main-color) flex flex-row items-center justify-center gap-2.5 lg:gap-4",
                        COMMON_SECTION_TITLE_FONT_SIZE,
                        MOBILE_TITLE_FLOW.ROW,
                        headingSize === "COMPACT" && COMPACT_SECTION_HEADING_CLASS,
                      )}>
                      {text?.map((word, wordIndex) => (
                        <Fragment key={wordIndex}>
                          <span
                            className={twMerge(
                              `${word?.variant === "italic" ? "font-playfair-display italic font-semibold text-(--cta-button-background)!" : ""}`,
                              word?.variant === "italic" && MOBILE_TITLE_FLOW.ITALIC_SPACE,
                              word?.classNames,
                            )}>
                            {word?.text.trim()}
                          </span>{" "}
                        </Fragment>
                      ))}
                    </h2>{" "}
                  </Fragment>
                ))}
              </div>

              {data?.header?.description?.map((text, index) => (
                <p
                  key={index}
                  className="reveal-text-animation font-instrument-sans text-sm md:text-base font-medium text-pretty text-center text-(--text-main-color) md:max-w-[80%]">
                  {text?.map((word, wordIndex) => (
                    <span key={wordIndex} className={twMerge("pl-1", word?.classNames)}>
                      {word?.text}
                    </span>
                  ))}
                </p>
              ))}
            </div>

            <div className="w-full flex flex-wrap items-center justify-center gap-4 sm:gap-6 max-w-xl mx-auto pt-10">
              {data?.ctas?.map((button, index) => (
                <CTAButton
                  key={index}
                  btnStyle={button.variant as "CTA_PRIMARY" | "CTA_SECONDARY"}
                  className={twMerge(button?.classNames, "reveal-animation")}
                  href={button.href as string}
                  target={button.target as "_blank" | "_self" | "_parent" | "_top"}
                  rel={button.rel as string}>
                  {button.label}
                </CTAButton>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReadyToScaleSection;
