import CTAButton from "@/app/components/common/ctaButton";
import HeroBgAbstract from "@/app/components/heroBgAbstract";
import { HERO_REVEAL_DELAY_CLASS } from "@/app/utils/constants/animation.constant";
import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { AboutUsHeroSectionInterface } from "@/app/utils/interface/section.interface";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

function AboutUsSectionHeroElem({ data, classNames }: AboutUsHeroSectionInterface) {
  // CSS entrance from first paint (no JS): title rows and description only rise (never hidden, LCP-safe); CTAs fade in
  const descriptionOrder = data?.header?.title?.length ?? 0;
  const ctaOrder = descriptionOrder + (data?.header?.description?.length ?? 0);

  return (
    <div
      className={twMerge(
        "w-full h-fit relative pt-32 pb-16 md:pt-40 md:pb-24 xl:pt-52 xl:pb-28 overflow-hidden",
        classNames,
      )}>
      <HeroBgAbstract />

      <div className="skyphr-container">
        <div className="w-full h-full relative z-20 flex flex-col items-center max-w-5xl mx-auto justify-center text-center">
          {/* One <h1> per page: title rows are block spans inside it, not separate <h1>s */}
          <h1 className={twMerge("flex flex-col items-center justify-center gap-1.5", MOBILE_TITLE_FLOW.HEADING)}>
            {data?.header?.title?.map((text, index) => (
              <Fragment key={index}>
                <span
                  className={twMerge(
                    "block skyphr-hero-rise font-instrument-sans text-4xl sm:text-5xl xl:text-[62px] 2xl:text-[72px] font-bold tracking-[-0.025em] leading-[1.06] text-(--text-main-color)",
                    HERO_REVEAL_DELAY_CLASS(index),
                    MOBILE_TITLE_FLOW.ROW,
                  )}>
                  {text?.map((word, wordIndex) => (
                    <span
                      key={wordIndex}
                      className={twMerge(
                        word?.variant === "italic" &&
                          "font-playfair-display italic font-bold! text-(--cta-button-background)",
                        word?.variant === "italic" && MOBILE_TITLE_FLOW.ITALIC_SPACE,
                      )}>
                      {word?.text}
                    </span>
                  ))}
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <div className="w-full flex flex-col items-center justify-center gap-4 pt-6 md:pt-7">
            {data?.header?.description?.map((text, index) => (
              <p
                key={index}
                className={twMerge(
                  "skyphr-hero-rise font-instrument-sans text-base lg:text-lg max-w-2xl font-medium leading-[1.65] text-pretty text-(--text-secondary-color)",
                  HERO_REVEAL_DELAY_CLASS(descriptionOrder + index),
                )}>
                {text?.map((word, wordIndex) => (
                  <span key={wordIndex} className={twMerge("block", word?.classNames)}>
                    {word?.text}
                  </span>
                ))}
              </p>
            ))}
          </div>

          <div
            className={twMerge(
              "skyphr-hero-fade pt-8 flex flex-wrap items-center justify-center gap-3.5",
              HERO_REVEAL_DELAY_CLASS(ctaOrder),
            )}>
            <CTAButton btnStyle="CTA_PRIMARY" href="/contact" className="w-full xs:w-fit">
              Start a Project
            </CTAButton>
            <CTAButton btnStyle="CTA_SECONDARY" href="/services" className="w-full xs:w-fit">
              Explore Services
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsSectionHeroElem;
