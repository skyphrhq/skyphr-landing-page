"use client";
import CaseStudyFlowStepCard from "@/app/components/caseStudyFlowStepCard";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import CaseStudyStackCard from "@/app/components/caseStudyStackCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyArchitectureSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "How It Fits Together": the flow steps down a numbered rail (the last one, the student, is the highlighted card),
// with the stack beside it on wide screens
function CaseStudyArchitectureSection({ data, tone = "GREY", classNames }: CaseStudyArchitectureSectionInterface) {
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
        <div className="grid grid-cols-1 gap-4 lg:gap-5 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start">
          <ol className="flex flex-col">
            {data.steps.map((step, index) => (
              <CaseStudyFlowStepCard
                key={step.title}
                data={step}
                index={index}
                isLast={index === data.steps.length - 1}
                className="reveal-animation"
              />
            ))}
          </ol>
          <CaseStudyStackCard data={data.stack} className="reveal-animation xl:sticky xl:top-28" />
        </div>
      </div>
    </div>
  );
}

export default CaseStudyArchitectureSection;
