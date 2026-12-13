"use client";
import CaseStudyImpactCard from "@/app/components/caseStudyImpactCard";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyImpactSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "Business Impact": bento grid. The first card is the large brand-blue one (2x2 from lg, so 1 + 5 cards fill a
// 3x3 grid); on md, an odd last card spans both columns so the grid never ends on a gap
function CaseStudyImpactSection({ data, tone = "WHITE", classNames }: CaseStudyImpactSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasOddLastCard = (data.cards.length - 1) % 2 === 1;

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
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {data.cards.map((card, index) => (
            <CaseStudyImpactCard
              key={card.title}
              data={card}
              index={index}
              isFeatured={index === 0}
              className={twMerge(
                "reveal-animation",
                index === 0 && "md:col-span-2 lg:row-span-2",
                hasOddLastCard && index === data.cards.length - 1 && index !== 0 && "md:col-span-2 lg:col-span-1",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CaseStudyImpactSection;
