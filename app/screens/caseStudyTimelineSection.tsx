"use client";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import CaseStudyTimelineStepCard from "@/app/components/caseStudyTimelineStepCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyTimelineSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "Development Approach": numbered steps on a vertical line (left rail on mobile, centre line with alternating cards
// from lg). The brand line fills as the timeline scrolls past; with reduced motion it's simply full
function CaseStudyTimelineSection({ data, tone = "GREY", classNames }: CaseStudyTimelineSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const timeline = timelineRef.current;
      if (!container || !timeline) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 75%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);

        gsap.utils.toArray<HTMLElement>(".reveal-animation").forEach((step) => {
          const stepAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: step, start: "top 85%" });
          gsap.fromTo(step, stepAnimation.FROM, stepAnimation.TO);
        });

        gsap.fromTo(
          ".case-study-timeline-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: timeline, start: "top 70%", end: "bottom 70%", scrub: true },
          },
        );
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
        <ol ref={timelineRef} className="relative flex flex-col gap-4 lg:gap-6">
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-0.5 -translate-x-1/2 bg-(--border-color) lg:left-1/2"
          />
          <span
            aria-hidden="true"
            className="case-study-timeline-progress absolute top-0 bottom-0 left-5 w-0.5 origin-top -translate-x-1/2 bg-linear-to-b from-(--cta-button-background) to-(--bg-blue-shade) lg:left-1/2"
          />
          {data.cards.map((card, index) => (
            <CaseStudyTimelineStepCard
              key={card.title}
              data={card}
              index={index}
              side={index % 2 === 0 ? "LEFT" : "RIGHT"}
              className="reveal-animation"
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

export default CaseStudyTimelineSection;
