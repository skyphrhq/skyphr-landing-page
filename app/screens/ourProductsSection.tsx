"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceSpotlightCard from "@/app/components/skyVoiceSpotlightCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { OurProductsSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// Home "Our Products": the section header, then the live Sky voice agent card (which animates itself)
function OurProductsSection({ data, classNames }: OurProductsSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, start: "top 80%" });
        gsap.fromTo(gsap.utils.toArray(".reveal-text-animation"), titleAnimation.FROM, titleAnimation.TO);
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} id="our-products" className={twMerge("w-full h-auto scroll-mt-20", COMMON_SECTION_PADDING, classNames)}>
      <div className="skyphr-container">
        <CommonSectionHeader header={data.header} />
        <SkyVoiceSpotlightCard data={data.skySpotlight} className="mx-auto max-w-7xl" />
      </div>
    </div>
  );
}

export default OurProductsSection;
