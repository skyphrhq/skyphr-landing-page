"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceCallRecord from "@/app/components/skyVoiceCallRecord";
import SkyVoiceInfoCard from "@/app/components/skyVoiceInfoCard";
import SkyVoiceInfoCardPoints from "@/app/components/skyVoiceInfoCardPoints";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { SkyVoiceAfterCallSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "Every call ends with something useful": a full saved call record (summary, outcome, lead, transcript, outcome
// legend), then the three things your team gets as cards
function SkyVoiceAfterCallSection({ data, classNames }: SkyVoiceAfterCallSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      // One entrance per block: the header, then the call record, then the cards as one group (no per-card stagger).
      // Skipped with reduced motion
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 70%" });
        gsap.fromTo(container.querySelectorAll(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);

        container.querySelectorAll<HTMLElement>("[data-reveal]").forEach((block) => {
          const blockAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: block, start: "top 85%" });
          gsap.fromTo(block, blockAnimation.FROM, blockAnimation.TO);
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
        "relative w-full h-auto scroll-mt-20 bg-(--skyai-lavender-bg)",
        COMMON_SECTION_PADDING,
        classNames,
      )}>
      <CommonSectionHeader
        header={data.header}
        className="pb-10! md:pb-16!"
        headerParentClass="tracking-tight"
        descriptionClass="max-w-170 text-(--skyai-voice-muted)"
      />

      <div className="skyphr-container flex flex-col gap-6 md:gap-8">
        {data.record ? (
          <div data-reveal>
            <SkyVoiceCallRecord data={data.record} outcomesTitle={data.outcomesTitle} outcomes={data.outcomes} />
          </div>
        ) : null}
        <div data-reveal className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.cards.map((card) => (
            <SkyVoiceInfoCard key={card.title} data={card}>
              <SkyVoiceInfoCardPoints points={card.points} />
            </SkyVoiceInfoCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceAfterCallSection;
