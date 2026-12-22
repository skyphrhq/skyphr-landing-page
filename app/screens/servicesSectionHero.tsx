import CTAButton from "@/app/components/common/ctaButton";
import HeroVideo from "@/app/components/common/heroVideo";
import { HERO_REVEAL_DELAY_CLASS } from "@/app/utils/constants/animation.constant";
import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { ServicesSectionHeroInterface } from "@/app/utils/interface/section.interface";
import Image from "next/image";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

function ServicesSectionHero({ data, classNames }: ServicesSectionHeroInterface) {
  // CSS entrance from first paint (no JS): title rows and description only rise (never hidden, LCP-safe); CTAs fade in
  const descriptionOrder = data?.header?.title?.length ?? 0;
  const ctaOrder = descriptionOrder + (data?.header?.description?.length ?? 0);
  return (
    <div className={twMerge("w-full h-fit relative overflow-hidden pt-28 pb-10 px-4 xl:pt-40 xl:pb-22", classNames)}>
      <div className="skyphr-container px-0!">
        <div className="w-ful h-full relative z-20 flex flex-col gap-10 xl:gap-20 md:flex-row items-center justify-center">
          <div className="w-full md:w-1/2">
            {/* All title rows sit in one heading so crawlers read the full title, not one heading per row */}
            <h1 className="flex flex-col items-start justify-start gap-2">
              {data?.header?.title?.map((titleRow, rowIndex) => (
                <span
                  className={twMerge(
                    "skyphr-hero-rise font-instrument-sans text-start text-4xl lg:text-[42px] 2xl:text-[54px] font-bold tracking-tight text-(--text-main-color) flex flex-wrap items-start justify-start gap-2 lg:gap-2.5 xl:gap-4",
                    HERO_REVEAL_DELAY_CLASS(rowIndex),
                  )}
                  key={rowIndex}>
                  {/* The trailing " " is invisible between flex items but keeps real word spaces in the HTML for SEO */}
                  {titleRow?.map((chunk, index) => {
                    return (
                      <Fragment key={index}>
                        <span
                          className={twMerge(
                            "font-instrument-sans",
                            chunk?.classNames,
                            chunk?.variant === "italic" && "italic font-semibold font-playfair-display",
                          )}>
                          {chunk.text.trim()}
                        </span>{" "}
                      </Fragment>
                    );
                  })}
                </span>
              ))}
            </h1>
            <div className="w-full flex flex-col items-start justify-start gap-4 pt-6">
              {data?.header?.description?.map((desc, index) => (
                <p
                  className={twMerge(
                    "skyphr-hero-rise font-instrument-sans text-sm sm:text-base lg:text-lg max-w-xl font-medium text-pretty text-start text-(--text-main-color)",
                    HERO_REVEAL_DELAY_CLASS(descriptionOrder + index),
                  )}
                  key={index}>
                  {desc?.map((chunk, chunkIndex) => (
                    <span
                      key={chunkIndex}
                      className={twMerge(
                        chunk.variant === "bold" ? "font-bold" : "",
                        chunk.variant === "italic" ? "font-italic" : "",
                        chunk.variant === "brand" ? "text-(--brand-color)" : "",
                        chunk.variant === "muted" ? "text-(--muted-color)" : "",
                      )}>
                      {chunk.text}
                    </span>
                  ))}
                </p>
              ))}
            </div>

            {data?.ctas && (
              <div className="w-full flex items-center justify-start gap-6 pt-10">
                {data?.ctas?.map((button, index) => (
                  <CTAButton
                    key={index}
                    btnStyle={button.variant as "CTA_PRIMARY" | "CTA_SECONDARY"}
                    className={twMerge(button?.classNames, "skyphr-hero-fade", HERO_REVEAL_DELAY_CLASS(ctaOrder + index))}
                    href={button.href as string}
                    target={button.target as "_blank" | "_self" | "_parent" | "_top"}
                    rel={button.rel as string}>
                    {button.label}
                  </CTAButton>
                ))}
              </div>
            )}
          </div>
          {data?.header?.heroVideo ? (
            <div className="w-full md:w-1/2">
              <HeroVideo data={data.header.heroVideo} />
            </div>
          ) : (
            data?.header?.heroImage && (
              <div className="w-full md:w-1/2">
                <Image
                  src={data.header.heroImage.imagePath}
                  // width={data.header.heroImage.width}
                  // height={data.header.heroImage.height}
                  width={840}
                  height={640}
                  quality={90}
                  priority
                  sizes="(min-width: 1280px) 720px, (min-width: 768px) 50vw, 100vw"
                  alt={data.header.heroImage.alt}
                  title={data.header.heroImage.alt}
                  loading={data.header.heroImage.loading}
                  className={twMerge(
                    "select-none pointer-events-none",
                    COMMON_BORDER_RADIUS,
                    data.header.heroImage.className,
                  )}
                />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default ServicesSectionHero;
