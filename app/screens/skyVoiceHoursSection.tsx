"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceFeaturePoint from "@/app/components/skyVoiceFeaturePoint";
import SkyVoiceHoursGrid from "@/app/components/skyVoiceHoursGrid";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { SkyVoiceHoursSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "Transfers that follow your team's hours": header on top, the week grid on the left and the rules on the right
// (stacks below lg). The grid card rises in with the header; once it's in, the combined-hours bars draw from the left,
// day by day, with gaps that shrink down the week so it reads as one sweep, not a queue
function SkyVoiceHoursSection({ data, classNames }: SkyVoiceHoursSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;
      const reveal = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, stagger: 0.08 });
      gsap.fromTo(container.querySelectorAll(".reveal-text-animation, [data-reveal]"), reveal.FROM, reveal.TO);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(container.querySelectorAll("[data-hours-bar]"), {
          scaleX: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: { amount: 0.45, ease: "power2.out" },
          scrollTrigger: { trigger: container.querySelector("[data-hours-grid]"), start: "top 75%" },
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
        "relative h-auto w-full scroll-mt-20 bg-(--root-white-color)",
        COMMON_SECTION_PADDING,
        classNames,
      )}>
      <CommonSectionHeader
        header={data.header}
        className="pb-10! md:pb-16!"
        headerParentClass="tracking-tight"
        descriptionClass="max-w-170 text-(--skyai-voice-muted)"
      />

      <div className="skyphr-container grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] xl:gap-16">
        <div data-reveal data-hours-grid>
          <SkyVoiceHoursGrid data={data.schedule} />
        </div>
        <div data-reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:pt-4">
          {data.points.map((point) => (
            <SkyVoiceFeaturePoint key={point.title} data={point} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceHoursSection;
