"use client";
import CaseStudyFlowStepCard from "@/app/components/caseStudyFlowStepCard";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyArchitectureSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "How It Fits Together": sticky header on the left, the flow down a numbered rail on the right. Scrolling fills the
// rail in order: a number circle fills top to bottom, the line below it fills down to the next circle, and so on to
// the last, highlighted step (a blue card whose number fills the same way)
function CaseStudyArchitectureSection({ data, tone = "GREY", classNames }: CaseStudyArchitectureSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const steps = gsap.utils.toArray<HTMLElement>(".case-study-flow-step");
      const firstNumber = steps[0]?.querySelector(".case-study-flow-number");
      const lastNumber = steps[steps.length - 1]?.querySelector(".case-study-flow-number");
      if (!firstNumber || !lastNumber) return;

      const rootStyles = getComputedStyle(document.documentElement);
      const whiteColor = rootStyles.getPropertyValue("--root-white-color").trim();
      const activeColor = rootStyles.getPropertyValue("--flow-step-active-bg").trim();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // One scrubbed timeline down the whole rail: circle 1 fills top to bottom, then its line runs down to circle 2,
      // circle 2 fills, and so on to the last circle. Each piece's duration is its height in px and the trigger spans
      // from the first circle's top to the last circle's bottom, so the fill's leading edge stays on the viewport's
      // 60% line the whole way (and everything reverses when scrolling back up)
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: firstNumber,
          start: "top 60%",
          endTrigger: lastNumber,
          end: "bottom 60%",
          scrub: 0.3,
        },
      });

      steps.forEach((step) => {
        const number = step.querySelector<HTMLElement>(".case-study-flow-number");
        const fill = step.querySelector(".case-study-flow-fill");
        const numberText = step.querySelector(".case-study-flow-number-text");
        if (!number || !fill || !numberText) return;

        const circleSize = number.offsetHeight;
        const at = timeline.duration();
        timeline.to(fill, { height: "100%", duration: circleSize, ease: "none" }, at);
        timeline.to(number, { borderColor: activeColor, duration: circleSize, ease: "none" }, at);
        timeline.to(numberText, { color: whiteColor, duration: circleSize * 0.3, ease: "none" }, at + circleSize * 0.4);
        if (!reduceMotion) {
          // A small pop as the circle finishes filling
          timeline.to(
            number,
            { scale: 1.15, duration: circleSize * 0.2, ease: "power1.inOut", yoyo: true, repeat: 1 },
            at + circleSize * 0.6,
          );
        }

        const track = step.querySelector<HTMLElement>(".case-study-flow-track");
        const progress = step.querySelector<HTMLElement>(".case-study-flow-progress");
        const dot = step.querySelector(".case-study-flow-progress-dot");
        if (!track || !progress || !dot) return;
        timeline.fromTo(
          progress,
          { height: "0%" },
          {
            height: "100%",
            duration: track.offsetHeight,
            ease: "none",
            // The dot rides the tip only while the line is on its way to the next circle
            onUpdate: () => {
              const filled = parseFloat(progress.style.height) || 0;
              gsap.set(dot, { opacity: filled > 2 && filled < 98 ? 1 : 0 });
            },
          },
          at + circleSize,
        );
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 75%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);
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
      <div className="skyphr-container flex flex-col items-stretch gap-10 lg:flex-row lg:gap-16 xl:gap-20">
        <div className="w-full self-start lg:sticky lg:top-30 lg:w-1/2">
          <CaseStudySectionHeader
            header={data.header}
            className="px-0! pb-0! md:pb-0! w-full! xmd:max-w-[90%] m-0!"
            h2ParentClass="items-start max-md:text-start"
            headerParentClass="justify-start gap-y-0 leading-tight lg:gap-y-1"
            descriptionClass="mx-0 max-w-140 text-left text-(--text-secondary-color) xl:text-lg"
          />
        </div>

        <ol className="w-full grow space-y-7 lg:w-1/2">
          {data.steps.map((step, index) => (
            <CaseStudyFlowStepCard
              key={step.title}
              data={step}
              index={index}
              isLast={index === data.steps.length - 1}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

export default CaseStudyArchitectureSection;
