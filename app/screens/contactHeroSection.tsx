"use client";
import HumanRoboHand from "@/app/assets/webp/skyphr-robo-human-hand.webp";
import CTAButton from "@/app/components/common/ctaButton";
import { HERO_REVEAL_DELAY_CLASS } from "@/app/utils/constants/animation.constant";
import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { ContactHeroSectionInterface } from "@/app/utils/interface/section.interface";
import Image from "next/image";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

function ContactHeroSection({ data, onStartProjectClick, classNames }: ContactHeroSectionInterface) {
  // CSS entrance from first paint (no JS): title rows and description only rise (never hidden, LCP-safe); CTAs fade in
  const descriptionOrder = data?.header?.title?.length ?? 0;
  const ctaOrder = descriptionOrder + (data?.header?.description?.length ?? 0);

  return (
    <div className={twMerge("w-full h-fit relative bg-white overflow-hidden pt-32 pb-20 xl:pt-55 xl:pb-35", classNames)}>
      <Image
        src={HumanRoboHand}
        alt="Human hand reaching towards a robotic hand, representing human and AI collaboration"
        title="Human hand reaching towards a robotic hand, representing human and AI collaboration"
        width={1500}
        height={982}
        className="w-full h-full pointer-events-none select-none absolute object-cover opacity-8 top-0 right-0 z-10"
        loading="eager"
      />
      <div className="skyphr-container">
        <div className="w-ful h-full relative z-20 flex flex-col items-center max-w-4xl mx-auto justify-center">
          {/* One <h1> per page: title rows are block spans inside it, not separate <h1>s */}
          <h1 className={twMerge("flex flex-col items-center justify-center leading-[1.1] max-md:text-center", MOBILE_TITLE_FLOW.HEADING)}>
            {data?.header?.title?.map((title, rowIndex) => {
              return (
                <Fragment key={rowIndex}>
                  <span
                    className={twMerge(
                      "block skyphr-hero-rise font-instrument-sans text-center text-4xl lg:text-5xl xl:text-[62px] 2xl:text-[72px] font-bold tracking-tight text-(--text-main-color)",
                      HERO_REVEAL_DELAY_CLASS(rowIndex),
                      MOBILE_TITLE_FLOW.ROW,
                    )}>
                    {title?.map((chunk, index) => {
                      return (
                        <span
                          className={twMerge(
                            "font-instrument-sans",
                            chunk?.classNames,
                            chunk?.variant === "italic" && "italic font-semibold font-playfair-display text-(--cta-button-background)",
                            chunk?.variant === "italic" && MOBILE_TITLE_FLOW.ITALIC_SPACE,
                          )}
                          key={index}>
                          {chunk.text}
                        </span>
                      );
                    })}
                  </span>{" "}
                </Fragment>
              );
            })}
          </h1>
          {data?.header?.description?.map((description, index) => {
            return (
              <p
                key={index}
                className={twMerge(
                  "skyphr-hero-rise font-instrument-sans text-xl max-w-xl font-medium text-pretty text-center pt-4 text-(--text-main-color)",
                  HERO_REVEAL_DELAY_CLASS(descriptionOrder + index),
                )}>
                {description.map((text, index) => {
                  return (
                    <span
                      key={index}
                      className={twMerge(
                        "font-playfair-display italic font-semibold text-(--text-main-color)",
                        text.variant === "italic" ? "italic" : "",
                        text.classNames,
                      )}>
                      {text.text}
                    </span>
                  );
                })}
              </p>
            );
          })}
          {data?.ctas && (
            <div className="w-full flex flex-col xs:flex-row items-center justify-center gap-6 max-w-xl mx-auto pt-10">
              {data?.ctas?.map((cta, index) => {
                return (
                  <CTAButton
                    key={index}
                    btnStyle={cta.variant}
                    className={twMerge(
                      "skyphr-hero-fade w-full xs:w-auto max-w-[60%] xs:max-w-max",
                      HERO_REVEAL_DELAY_CLASS(ctaOrder + index),
                      cta.classNames,
                    )}
                    onClick={!cta?.href ? onStartProjectClick : undefined}
                    href={cta.href as string}
                    target={cta.target as "_blank" | "_self" | "_parent" | "_top"}
                    rel={cta.rel as string}>
                    {cta.label}
                  </CTAButton>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactHeroSection;
