"use client";
import CTAButton from "@/app/components/common/ctaButton";
import SkyVoiceLiveCallCard from "@/app/components/skyVoiceLiveCallCard";
import { gsap } from "@/app/lib/gsap";
import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { SkyVoiceHeroSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { Fragment, useRef } from "react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Entrance, by role: the title rows lead (they only rise, never hidden, so LCP isn't delayed), the call card lands
// with them, then the description and CTAs follow; the highlights fade last. Delays shrink so it reads as one wave
const HERO_ENTRANCE: { selector: string; delay: number; duration: number }[] = [
  { selector: "[data-hero-title]", delay: 0, duration: 0.8 },
  { selector: "[data-hero-card]", delay: 0.1, duration: 0.9 },
  { selector: "[data-hero-chip]", delay: 0.05, duration: 0.6 },
  { selector: "[data-hero-description]", delay: 0.16, duration: 0.7 },
  { selector: "[data-hero-ctas]", delay: 0.22, duration: 0.7 },
  { selector: "[data-hero-highlights]", delay: 0.27, duration: 0.6 },
];

// /ai-voice-agent hero: pitch on the left (chip, title, description, CTAs, proof points), the live demo call on the
// right. Stacks below lg with the call under the CTAs
function SkyVoiceHeroSection({ data, classNames }: SkyVoiceHeroSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      HERO_ENTRANCE.forEach(({ selector, delay, duration }) => {
        gsap.to(selector, { y: 0, opacity: 1, delay, duration, ease: "power3.out", stagger: 0.06 });
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      id={data.id}
      className={twMerge(
        "relative isolate h-auto w-full overflow-hidden text-(--text-main-color)",
        "pt-30 pb-16 xl:pt-44 xl:pb-24",
        classNames,
      )}>
      {/* Faint vertical grid, lavender wash, two blurred glows and film grain */}
      <div aria-hidden="true" className="skyai-voice-bg absolute inset-0 -z-10">
        <span className="skyai-voice-blob skyai-voice-blob-center" />
        <span className="skyai-voice-blob skyai-voice-blob-corner" />
        <span className="skyai-voice-grain" />
      </div>

      <div className="skyphr-container grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-start">
          {data.chip ? (
            <span
              data-hero-chip
              className="skyphr-hero-fade skyai-voice-chip mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-inter text-xs font-semibold text-(--text-main-color) sm:text-sm">
              <span aria-hidden="true" className="skyai-voice-live-dot size-2 rounded-full" />
              {data.chip}
            </span>
          ) : null}

          <h1 className={twMerge("flex flex-col gap-1 lg:items-start", MOBILE_TITLE_FLOW.HEADING)}>
            {data.header.title.map((titleRow, rowIndex) => (
              <Fragment key={rowIndex}>
                <span
                  data-hero-title
                  className={twMerge(
                    "skyphr-hero-rise font-instrument-sans text-4xl font-bold tracking-tight text-(--text-main-color) lg:text-5xl xl:text-[64px] 2xl:text-[76px]",
                    MOBILE_TITLE_FLOW.ROW,
                  )}>
                  {titleRow.map((chunk, index) => (
                    <Fragment key={index}>
                      <span
                        className={twMerge(
                          "font-instrument-sans",
                          MOBILE_TITLE_FLOW.ANIMATED_CHUNK,
                          chunk.variant === "italic" &&
                            "skyai-voice-headline-accent px-[0.1em] -mx-[0.1em] font-playfair-display font-bold! italic",
                          chunk.classNames,
                        )}>
                        {chunk.text}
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
              data-hero-description
              className="skyphr-hero-fade mt-6 max-w-140 font-instrument-sans text-base leading-[1.65] text-pretty text-(--skyai-voice-muted) sm:text-lg">
              {description.map((chunk, chunkIndex) => (
                <span key={chunkIndex} className={chunk.classNames}>
                  {chunk.text}
                </span>
              ))}
            </p>
          ))}

          {data.ctas?.length ? (
            <div
              data-hero-ctas
              className="skyphr-hero-fade mt-8 flex w-full flex-col items-center gap-3 xs:w-auto xs:flex-row xs:flex-wrap lg:justify-start">
              {data.ctas.map((button, index) => (
                <CTAButton
                  key={index}
                  btnStyle={button.variant}
                  href={button.href}
                  target={button.target}
                  rel={button.rel}
                  icon={<LuArrowRight aria-hidden="true" />}
                  className={twMerge("w-full min-w-0 xs:w-fit", button.classNames)}>
                  {button.label}
                </CTAButton>
              ))}
            </div>
          ) : null}

          {data.highlights?.length ? (
            <ul
              data-hero-highlights
              className="skyphr-hero-fade mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
              {data.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 font-inter text-sm font-medium text-(--skyai-voice-body)">
                  <span
                    aria-hidden="true"
                    className="grid size-5 place-items-center rounded-full bg-(--skyai-lavender-soft) text-xs text-(--cta-button-background)">
                    <LuCheck />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div data-hero-card className="skyphr-hero-fade mx-auto w-full max-w-140 lg:max-w-none">
          <SkyVoiceLiveCallCard data={data.console} />
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceHeroSection;
