"use client";
import CTAButton from "@/app/components/common/ctaButton";
import HeroBgAbstract from "@/app/components/heroBgAbstract";
import PortfolioTechSlider from "@/app/components/portfolioTechSlider";
import { gsap } from "@/app/lib/gsap";
import { HERO_REVEAL_ANIMATION } from "@/app/utils/constants/animation.constant";
import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { PortfolioHeroSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { Fragment, useRef } from "react";
import { twMerge } from "tailwind-merge";

function PortfolioHeroSection({ data, classNames }: PortfolioHeroSectionInterface) {
  const animationContainer = useRef<HTMLDivElement>(null);

  // Same reveal as the home hero (heroSectionEle): each <h1> row is the LCP element and only rises (`.skyphr-hero-rise`,
  // never hidden); the description, each CTA and the slider fade in (`.skyphr-hero-fade`), staggered one after another
  useGSAP(
    () => {
      const elements = gsap.utils.toArray(".skyphr-hero-rise, .skyphr-hero-fade");
      gsap.to(elements, HERO_REVEAL_ANIMATION);
    },
    { scope: animationContainer },
  );

  return (
    <div
      className={twMerge(
        "relative w-full h-auto overflow-hidden bg-(--root-white-color) pt-30 pb-15 md:pt-42 md:pb-20 xl:pt-50 xl:pb-25",
        classNames,
      )}>
      <HeroBgAbstract className="opacity-60" />
      <div ref={animationContainer} className="skyphr-container relative z-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <h1 className="font-instrument-sans text-4xl font-bold leading-[1.08] tracking-tight text-(--text-main-color) md:text-5xl xl:text-[64px] 2xl:text-[72px]">
            {data.header.title.map((titleRow, rowIndex) => (
              <Fragment key={rowIndex}>
                <span className={twMerge("skyphr-hero-rise block", MOBILE_TITLE_FLOW.ROW)}>
                  {/* The trailing " " keeps real word spaces in the HTML */}
                  {titleRow.map((chunk, index) => (
                    <Fragment key={index}>
                      <span
                        className={twMerge(
                          chunk.variant === "italic" &&
                            "italic font-semibold font-playfair-display text-(--cta-button-background)",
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
              className="skyphr-hero-fade max-w-3xl pt-6 font-inter text-base leading-7 text-pretty text-(--text-secondary-color) md:text-lg md:leading-8">
              {description.map((chunk) => chunk.text).join(" ")}
            </p>
          ))}

          {data.ctas && data.ctas.length > 0 && (
            <div className="flex w-full flex-col items-center justify-center gap-4 pt-10 xs:flex-row sm:gap-6">
              {data.ctas.map((cta) => (
                <CTAButton
                  key={cta.label}
                  btnStyle={cta.variant}
                  href={cta.href}
                  target={cta.target}
                  rel={cta.rel}
                  className={twMerge("skyphr-hero-fade w-full xs:w-fit", cta.classNames)}>
                  {cta.label}
                </CTAButton>
              ))}
            </div>
          )}
        </div>

        {data.techSlider.technologies.length > 0 && (
          <PortfolioTechSlider data={data.techSlider} className="skyphr-hero-fade mt-12 md:mt-16" />
        )}
      </div>
    </div>
  );
}

export default PortfolioHeroSection;
