"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import CTAButton from "@/app/components/common/ctaButton";
import PortfolioProjectCard from "@/app/components/portfolioProjectCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { LatestCaseStudiesSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

function LatestCaseStudiesSection({ data, projects, classNames }: LatestCaseStudiesSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const titleSec = gsap.utils.toArray(".reveal-text-animation");
      const getTitleAnimations = COMMON_SCROLL_TRIGGER_ANIMATION({
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom top",
      });
      gsap.fromTo(titleSec, getTitleAnimations.FROM, getTitleAnimations.TO);

      const revealCard = gsap.utils.toArray(".reveal-animation");
      const getCardAnimations = COMMON_SCROLL_TRIGGER_ANIMATION({
        trigger: containerRef.current,
        start: "top 50%",
        end: "bottom top",
      });
      gsap.fromTo(revealCard, getCardAnimations.FROM, getCardAnimations.TO);
    },
    { scope: containerRef },
  );

  return (
    <div className={twMerge("w-full h-auto bg-(--about-us-card-bg)", COMMON_SECTION_PADDING, classNames)} ref={containerRef}>
      <div className="skyphr-container">
        <CommonSectionHeader header={data.header} />
        {/* Same card as /portfolio, newest case studies first */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {projects.map((project) => (
            <PortfolioProjectCard
              key={project.slug}
              data={project}
              ctaLabel={data.ctaLabel}
              className="reveal-animation"
            />
          ))}
        </div>
        {data.cta && (
          <div className="w-full flex justify-center pt-8 lg:pt-12">
            <CTAButton
              btnStyle={data.cta.variant}
              href={data.cta.href}
              className="reveal-animation @max-xs:max-w-62! @max-xs:min-w-62!">
              {data.cta.label}
            </CTAButton>
          </div>
        )}
      </div>
    </div>
  );
}

export default LatestCaseStudiesSection;
