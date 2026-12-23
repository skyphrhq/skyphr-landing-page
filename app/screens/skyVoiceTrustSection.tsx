"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceGuardrailCard from "@/app/components/skyVoiceGuardrailCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { SkyVoiceTrustSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "A voice agent you stay in control of": the guardrails as a 3 / 2 / 1 column grid of cards, each ending with what
// the rule sounds like on a call. Entrance: header, then the grid as one block
function SkyVoiceTrustSection({ data, classNames }: SkyVoiceTrustSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;
      const reveal = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, stagger: 0.08 });
      gsap.fromTo(container.querySelectorAll(".reveal-text-animation, [data-reveal]"), reveal.FROM, reveal.TO);
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      id={data.id}
      className={twMerge(
        "relative h-auto w-full scroll-mt-20 bg-(--skyai-lavender-bg)",
        COMMON_SECTION_PADDING,
        classNames,
      )}>
      <CommonSectionHeader
        header={data.header}
        className="pb-10! md:pb-16!"
        headerParentClass="tracking-tight"
        descriptionClass="max-w-170 text-(--skyai-voice-muted)"
      />

      <div className="skyphr-container">
        <div data-reveal className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.principles.map((principle) => (
            <SkyVoiceGuardrailCard key={principle.title} data={principle} practiceLabel={data.practiceLabel} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceTrustSection;
