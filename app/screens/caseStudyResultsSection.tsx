"use client";
import CaseStudyKeyResultCard from "@/app/components/caseStudyKeyResultCard";
import CaseStudyOutcomeCard from "@/app/components/caseStudyOutcomeCard";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyResultsSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "What the Platform Delivers": the dark key-result card first (when there is one), then the outcome cards
function CaseStudyResultsSection({ data, tone = "WHITE", classNames }: CaseStudyResultsSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 75%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);

        const cardAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 65%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-animation"), cardAnimation.FROM, cardAnimation.TO);
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      id={data.id}
      className={twMerge(
        "relative w-full h-auto scroll-mt-20",
        tone === "GREY" ? "bg-(--about-us-card-bg)" : "bg-(--root-white-color)",
        COMMON_SECTION_PADDING,
        classNames,
      )}>
      <div className="skyphr-container">
        <CaseStudySectionHeader header={data.header} />
        {/* 4 across with the key-result card, 3 without it, so the row never ends in an empty column */}
        <div
          className={twMerge(
            "grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5",
            data.keyResult ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}>
          {data.keyResult && <CaseStudyKeyResultCard data={data.keyResult} className="reveal-animation" />}
          {data.cards.map((card, index) => (
            <CaseStudyOutcomeCard key={card.title} data={card} index={index} className="reveal-animation lg:min-h-52" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CaseStudyResultsSection;
