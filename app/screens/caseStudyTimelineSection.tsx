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
// from lg). Scrolling fills it in order: the brand line runs down to a circle, the circle fills top to bottom, the line
// carries on to the next one
function CaseStudyTimelineSection({ data, tone = "GREY", classNames }: CaseStudyTimelineSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const timeline = timelineRef.current;
      if (!container || !timeline) return;

      // The line's progress grows with the scroll, its tip held on the viewport's 60% line. Each number circle sits
      // above the line (white background), so as the tip passes behind a circle that circle fills top to bottom over
      // the same scroll, then the line carries on below it: circle, line, next circle... and all of it reverses
      // when scrolling back up. A colour change tied to the scroll, so it runs for reduced-motion users too
      const rootStyles = getComputedStyle(document.documentElement);
      const whiteColor = rootStyles.getPropertyValue("--root-white-color").trim();
      const brandColor = rootStyles.getPropertyValue("--cta-button-background").trim();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const dot = timeline.querySelector(".case-study-timeline-progress-dot");
      gsap.fromTo(
        ".case-study-timeline-progress",
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 60%",
            end: "bottom 60%",
            scrub: 0.3,
            // The dot rides the tip only while the line is on its way
            onUpdate: (self) => dot && gsap.set(dot, { opacity: self.progress > 0.01 && self.progress < 0.99 ? 1 : 0 }),
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".case-study-timeline-number").forEach((number) => {
        const fill = number.querySelector(".case-study-timeline-fill");
        const numberText = number.querySelector(".case-study-timeline-number-text");
        const card = number.parentElement?.querySelector(".case-study-timeline-card");
        if (!fill || !numberText || !card) return;

        const circleTimeline = gsap.timeline({
          scrollTrigger: { trigger: number, start: "top 60%", end: "bottom 60%", scrub: 0.3 },
        });
        circleTimeline
          .to(fill, { height: "100%", duration: 1, ease: "none" }, 0)
          .to([number, card], { borderColor: brandColor, duration: 1, ease: "none" }, 0)
          .to(numberText, { color: whiteColor, duration: 0.3, ease: "none" }, 0.4);
        if (!reduceMotion) {
          // A small pop as the circle finishes filling
          circleTimeline.to(number, { scale: 1.15, duration: 0.2, ease: "power1.inOut", yoyo: true, repeat: 1 }, 0.6);
        }
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 75%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);

        gsap.utils.toArray<HTMLElement>(".reveal-animation").forEach((step) => {
          const stepAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: step, start: "top 85%" });
          gsap.fromTo(step, stepAnimation.FROM, stepAnimation.TO);
        });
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
            className="case-study-timeline-progress absolute top-0 left-5 h-0 w-0.5 -translate-x-1/2 bg-(--cta-button-background) lg:left-1/2">
            <span className="case-study-timeline-progress-dot absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-(--cta-button-background) opacity-0" />
          </span>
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
