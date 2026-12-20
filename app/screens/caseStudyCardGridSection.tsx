"use client";
import CaseStudyIconCard from "@/app/components/caseStudyIconCard";
import CaseStudyInfoCard from "@/app/components/caseStudyInfoCard";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyCardGridSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

const GRID_COLUMNS_CLASS = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
  5: "md:grid-cols-2 lg:grid-cols-3",
  6: "md:grid-cols-2 lg:grid-cols-3",
};

// One section for every "heading + cards" block of a case study (The Brief, Where Students Were Getting Lost,
// Inside the Product, Technical Engineering & Security, Technologies); the page picks the columns, the band colour
// and the card style
function CaseStudyCardGridSection({
  data,
  columns = 3,
  tone = "WHITE",
  cardStyle = "PLAIN",
  classNames,
}: CaseStudyCardGridSectionInterface) {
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
        <div className={twMerge("grid grid-cols-1 gap-4 lg:gap-5", GRID_COLUMNS_CLASS[columns])}>
          {data.cards.map((card, index) =>
            cardStyle === "PLAIN" ? (
              <CaseStudyInfoCard key={card.title} data={card} className="reveal-animation" />
            ) : (
              <CaseStudyIconCard
                key={card.title}
                data={card}
                index={index}
                theme={cardStyle === "ICON_DARK" ? "DARK" : "LIGHT"}
                className="reveal-animation"
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export default CaseStudyCardGridSection;
