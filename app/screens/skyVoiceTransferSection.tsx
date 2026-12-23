"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceFeaturePoint from "@/app/components/skyVoiceFeaturePoint";
import SkyVoiceTransferDemo from "@/app/components/skyVoiceTransferDemo";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { SkyVoiceTransferSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// "Hands off to your team": the pitch and the points on the left, the live transfer demo on the right (stacks below
// lg). Entrance: the header leads, the demo card rises with it; the points arrive together as one block
function SkyVoiceTransferSection({ data, classNames }: SkyVoiceTransferSectionInterface) {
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
        "relative h-auto w-full scroll-mt-20 overflow-hidden bg-(--skyai-lavender-bg)",
        COMMON_SECTION_PADDING,
        classNames,
      )}>
      <div className="skyphr-container grid items-center gap-12 lg:grid-cols-2 xl:gap-20">
        <div>
          <CommonSectionHeader
            header={data.header}
            className="w-full! px-0! pb-8! md:pb-10!"
            headerParentClass="tracking-tight"
            h2ParentClass="lg:text-start"
            descriptionClass="text-(--skyai-voice-muted) lg:mx-0 lg:text-start"
          />
          <div data-reveal className="grid gap-6 sm:grid-cols-2">
            {data.points.map((point) => (
              <SkyVoiceFeaturePoint key={point.title} data={point} />
            ))}
          </div>
        </div>

        <div data-reveal>
          <SkyVoiceTransferDemo data={data.demo} className="mx-auto max-w-140 lg:max-w-none" />
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceTransferSection;
