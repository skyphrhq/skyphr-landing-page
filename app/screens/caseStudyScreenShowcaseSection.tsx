"use client";
import CaseStudyScreenPreview from "@/app/components/caseStudyScreenPreview";
import CaseStudyScreenShowcaseCard from "@/app/components/caseStudyScreenShowcaseCard";
import CaseStudySectionHeader from "@/app/components/caseStudySectionHeader";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_BORDER_RADIUS, COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { CaseStudyScreenShowcaseSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

// "Inside the Product" for app case studies. From lg: the screens' copy scrolls in the left column while the phone
// stays pinned (sticky) on the right, and its screen crossfades to whichever copy block crosses the middle of the
// viewport. Below lg there's no room for a sticky column, so each block carries its own phone under the copy.
// Keep `overflow-hidden` off this section and its wrappers, or `position: sticky` stops working
function CaseStudyScreenShowcaseSection({ data, tone = "WHITE", classNames }: CaseStudyScreenShowcaseSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const screenCount = data.screens.length;

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      // Which screen the phone shows follows the scroll (a swap, not a motion), so it runs for reduced motion too
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>(".case-study-screen-row").forEach((row, index) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => self.isActive && setActiveIndex(index),
          });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 75%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);

        gsap.utils.toArray<HTMLElement>(".case-study-screen-row").forEach((row) => {
          const rowAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: row, start: "top 80%", stagger: 0.15 });
          gsap.fromTo(
            row.querySelectorAll(".case-study-screen-copy, .case-study-screen-preview"),
            rowAnimation.FROM,
            rowAnimation.TO,
          );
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
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <ol className="flex flex-col gap-16 md:gap-24 lg:gap-0">
            {data.screens.map((screen, index) => (
              <CaseStudyScreenShowcaseCard
                key={screen.title}
                data={screen}
                index={index}
                isActive={index === activeIndex}
                className="case-study-screen-row"
              />
            ))}
          </ol>

          {/* Desktop phone: pinned under the navbar for the whole list, every screen stacked, only the active one shown */}
          <div className="hidden lg:block">
            <div className="sticky top-20 flex h-[calc(100svh-5rem)] items-center">
              <div
                className={twMerge(
                  "relative h-[min(calc(100svh-9rem),760px)] w-full bg-(--about-us-card-bg)",
                  COMMON_BORDER_RADIUS,
                )}>
                {data.screens.map((screen, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={screen.title}
                      aria-hidden={!isActive}
                      className={twMerge(
                        // Opacity only: the phone itself must not move, only its screen changes (a translate / scale
                        // here makes the two overlapping phones read as one phone bouncing on every swap)
                        "absolute inset-0 flex items-center justify-center pb-10 transition-opacity duration-500 ease-out motion-reduce:transition-none",
                        isActive ? "opacity-100" : "opacity-0",
                      )}>
                      <CaseStudyScreenPreview data={screen} index={index} className="h-[82%] w-auto" />
                    </div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3 font-inter text-sm font-semibold text-(--text-secondary-color)">
                  <span className="text-(--cta-button-background)">{String(activeIndex + 1).padStart(2, "0")}</span>
                  <span className="relative h-0.5 w-24 overflow-hidden rounded-full bg-(--border-color)">
                    <span
                      className="absolute inset-y-0 left-0 bg-(--cta-button-background) transition-[width] duration-500 motion-reduce:transition-none"
                      style={{ width: `${((activeIndex + 1) / screenCount) * 100}%` }}
                    />
                  </span>
                  <span>{String(screenCount).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyScreenShowcaseSection;
