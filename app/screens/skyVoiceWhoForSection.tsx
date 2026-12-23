"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceIndustryPanel from "@/app/components/skyVoiceIndustryPanel";
import SkyVoiceIndustryTab from "@/app/components/skyVoiceIndustryTab";
import SkyVoiceWhoForCta from "@/app/components/skyVoiceWhoForCta";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { SkyVoiceWhoForSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { KeyboardEvent, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

// "Built for businesses that can't miss a call": a row of industry tabs (scrolls sideways on small screens), the
// selected industry's panel, and the "industry isn't listed?" CTA. Tabs follow the ARIA tabs pattern
// (arrow keys, Home / End). Entrance: header, then tabs + panel as one block
function SkyVoiceWhoForSection({ data, classNames }: SkyVoiceWhoForSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const industries = data.industries;
  const active = industries[activeIndex];

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;
      const reveal = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container, stagger: 0.08 });
      gsap.fromTo(container.querySelectorAll(".reveal-text-animation, [data-reveal]"), reveal.FROM, reveal.TO);
    },
    { scope: containerRef },
  );

  const focusTab = (index: number) => {
    setActiveIndex(index);
    tablistRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = industries.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    focusTab(keys[event.key]);
  };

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
        className="pb-10! md:pb-14!"
        headerParentClass="tracking-tight"
        descriptionClass="max-w-170 text-(--skyai-voice-muted)"
      />

      <div className="skyphr-container flex flex-col gap-6">
        <div data-reveal className="flex flex-col gap-6">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label={data.labels.tablist}
            className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:justify-center lg:px-0">
            {industries.map((industry, index) => (
              <SkyVoiceIndustryTab
                key={industry.id}
                industry={industry}
                isActive={index === activeIndex}
                tabId={`${baseId}-tab-${industry.id}`}
                panelId={`${baseId}-panel-${industry.id}`}
                onSelect={() => setActiveIndex(index)}
                onKeyDown={handleKeyDown}
              />
            ))}
          </div>

          <SkyVoiceIndustryPanel
            key={active.id}
            industry={active}
            labels={data.labels}
            tabId={`${baseId}-tab-${active.id}`}
            panelId={`${baseId}-panel-${active.id}`}
          />
        </div>

        <SkyVoiceWhoForCta data={data.cta} />
      </div>
    </div>
  );
}

export default SkyVoiceWhoForSection;
