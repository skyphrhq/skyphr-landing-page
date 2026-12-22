import CaseStudyProjectInfoCard from "@/app/components/caseStudyProjectInfoCard";
import { HERO_REVEAL_DELAY_CLASS } from "@/app/utils/constants/animation.constant";
import { MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { CaseStudyHeroSectionInterface } from "@/app/utils/interface/section.interface";
import Image from "next/image";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

function CaseStudyHeroSection({ data, classNames }: CaseStudyHeroSectionInterface) {
  // CSS entrance from first paint (no JS). The <h1> and description can be the LCP element, so they only rise
  // (`.skyphr-hero-rise`, never hidden); the info card and image fade in. Staggered in reading order.
  const descriptionCount = data.header.description?.length ?? 0;

  return (
    <div className={twMerge("relative w-full h-auto bg-(--root-white-color) pt-30 md:pt-42 xl:pt-50", classNames)}>
      <div className="skyphr-container">
        {/* Title on the left, project info card on the right, both sitting on the same bottom line */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="lg:max-w-[58%] xl:w-[65%]">
            <h1 className="skyphr-hero-rise font-instrument-sans text-4xl font-bold leading-[1.08] tracking-tight text-(--text-main-color) md:text-5xl xl:text-[64px]">
              {data.header.title.map((titleRow, rowIndex) => (
                <Fragment key={rowIndex}>
                  <span className={twMerge("block", MOBILE_TITLE_FLOW.ROW)}>
                    {/* The trailing " " keeps real word spaces in the HTML */}
                    {titleRow.map((chunk, index) => (
                      <Fragment key={index}>
                        <span
                          className={twMerge(
                            chunk.variant === "brand" && "text-(--cta-button-background)",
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
                className={twMerge(
                  "skyphr-hero-rise max-w-[80%] pt-6 font-inter text-base leading-7 text-pretty text-(--text-secondary-color) md:text-lg xl:text-xl md:leading-8",
                  HERO_REVEAL_DELAY_CLASS(1 + index),
                )}>
                {description.map((chunk) => chunk.text).join(" ")}
              </p>
            ))}
          </div>

          {data.projectInfo && data.projectInfo.items.length > 0 && (
            <CaseStudyProjectInfoCard
              data={data.projectInfo}
              className={twMerge("skyphr-hero-fade lg:w-85 lg:shrink-0 xl:w-[35%]", HERO_REVEAL_DELAY_CLASS(1 + descriptionCount))}
            />
          )}
        </div>

        {data.heroImage && (
          <div
            className={twMerge(
              "skyphr-hero-fade mt-10 overflow-hidden rounded-2xl bg-(--about-us-card-bg) md:mt-14 lg:rounded-3xl",
              HERO_REVEAL_DELAY_CLASS(2 + descriptionCount),
            )}>
            <Image
              src={data.heroImage.imagePath}
              alt={data.heroImage.alt}
              title={data.heroImage.alt}
              width={data.heroImage.width}
              height={data.heroImage.height}
              loading={data.heroImage.loading || "eager"}
              priority
              className={twMerge("w-full h-auto object-cover", data.heroImage.className)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default CaseStudyHeroSection;
