import CTAButton from "@/app/components/common/ctaButton";
import SkyVoiceCallConsole from "@/app/components/skyVoiceCallConsole";
import { HERO_REVEAL_DELAY_CLASS } from "@/app/utils/constants/animation.constant";
import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { SkyVoiceHeroSectionInterface } from "@/app/utils/interface/section.interface";
import { Fragment } from "react";
import { LuArrowRight } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

function SkyVoiceHeroSection({ data, classNames }: SkyVoiceHeroSectionInterface) {
  // CSS entrance from first paint (no JS): headline chunks and description only rise (never hidden, LCP-safe);
  // CTAs and the call console fade in, staggered in reading order
  const descriptionOrder = data?.header?.title?.length ?? 0;
  const ctaOrder = descriptionOrder + (data.header.description?.length ?? 0);

  return (
    <div
      id={data.id}
      className={twMerge(
        "relative isolate w-full h-auto overflow-hidden text-(--text-main-color)",
        classNames,
        "pt-30 pb-20 xl:pt-55 xl:pb-35",
      )}>
      {/* Faint vertical grid, lavender wash, two blurred glows and film grain */}
      <div aria-hidden="true" className="skyai-voice-bg absolute inset-0 -z-10">
        <span className="skyai-voice-blob skyai-voice-blob-center" />
        <span className="skyai-voice-blob skyai-voice-blob-corner" />
        <span className="skyai-voice-grain" />
      </div>

      <div className="skyphr-container">
        <div className="mx-auto flex max-w-295 flex-col items-center text-center">
          <h1 className={twMerge("flex flex-col items-center justify-center gap-2", MOBILE_TITLE_FLOW.HEADING)}>
            {data?.header?.title?.map((titleRow, rowIndex) => (
              <Fragment key={rowIndex}>
                <span
                  className={twMerge(
                    "font-instrument-sans text-center text-4xl lg:text-5xl xl:text-[75px] 2xl:text-[92px] font-bold text-(--text-main-color)",
                    MOBILE_TITLE_FLOW.ROW,
                  )}>
                  {titleRow?.map((chunk, index) => {
                    return (
                      <span
                        className={twMerge(
                          "font-instrument-sans skyphr-hero-rise px-2",
                          HERO_REVEAL_DELAY_CLASS(rowIndex),
                          // Chunks have no spaces between them, so below md each must be its own inline-block or the row can't wrap
                          MOBILE_TITLE_FLOW.ANIMATED_CHUNK,
                          chunk?.classNames,
                          chunk?.variant === "italic" &&
                            "italic font-bold! font-playfair-display skyai-voice-headline-accent ",
                        )}
                        key={index}>
                        {chunk.text}
                      </span>
                    );
                  })}
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          {data.header.description?.map((description, index) => (
            <p
              className={twMerge(
                "skyphr-hero-rise mt-6 max-w-145 font-instrument-sans text-base leading-[1.6] text-pretty text-(--skyai-voice-muted) sm:text-lg",
                HERO_REVEAL_DELAY_CLASS(descriptionOrder + index),
              )}
              key={index}>
              {description.map((chunk, chunkIndex) => (
                <span className={twMerge(chunk?.classNames)} key={chunkIndex}>
                  {chunk.text}
                </span>
              ))}
            </p>
          ))}

          {data.ctas && data.ctas.length > 0 && (
            <div className=" mt-8 flex w-full flex-col items-center justify-center gap-3 xs:w-auto xs:flex-row xs:flex-wrap">
              {data.ctas.map((button, index) => (
                <CTAButton
                  key={index}
                  btnStyle={button.variant}
                  href={button.href}
                  target={button.target}
                  rel={button.rel}
                  icon={<LuArrowRight aria-hidden="true" />}
                  className={twMerge(
                    "skyphr-hero-fade w-full min-w-0 xs:w-fit xs:min-w-[270px]",
                    HERO_REVEAL_DELAY_CLASS(ctaOrder + index),
                    button.classNames,
                  )}>
                  {button.label}
                </CTAButton>
              ))}
            </div>
          )}

          <SkyVoiceCallConsole
            data={data.console}
            className={twMerge("mt-11 sm:mt-16 skyphr-hero-fade", HERO_REVEAL_DELAY_CLASS(ctaOrder + (data.ctas?.length ?? 0)))}
          />
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceHeroSection;
