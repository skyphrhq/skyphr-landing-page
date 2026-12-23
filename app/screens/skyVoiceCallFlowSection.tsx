"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import SkyVoiceCallFlowStage from "@/app/components/skyVoiceCallFlowStage";
import SkyVoiceFlowProgressTab from "@/app/components/skyVoiceFlowProgressTab";
import SkyVoiceFlowStepItem from "@/app/components/skyVoiceFlowStepItem";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING, SKY_VOICE_CALL_FLOW_LABELS } from "@/app/utils/constants/common.constant";
import { PrefersReducedMotion } from "@/app/utils/helpers/helper";
import { SkyVoiceCallFlowSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

// Below lg the steps advance on their own while the section is on screen
const AUTO_ADVANCE_MS = 5200;
const DESKTOP_QUERY = "(min-width: 1024px)";

// "What happens in 90 seconds". From lg: the steps scroll on the left and the stage stays sticky on the right,
// showing the step whose row crosses the middle of the screen; a rail beside the steps fills as you scroll.
// Below lg: time pills over the stage pick the step (and it auto-advances), with the active step's copy underneath
function SkyVoiceCallFlowSection({ data, classNames }: SkyVoiceCallFlowSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const activeStep = data.steps[activeIndex];
  const lenis = useLenis();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;
      const reveal = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: container });
      gsap.fromTo(container.querySelectorAll(".reveal-text-animation"), reveal.FROM, reveal.TO);

      ScrollTrigger.create({ trigger: container, onToggle: (self) => setIsInView(self.isActive) });

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_QUERY, () => {
        gsap.utils.toArray<HTMLElement>("[data-flow-step]", container).forEach((step, index) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setActiveIndex(index),
          });
        });
        gsap.fromTo(
          "[data-flow-rail-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-flow-steps]", start: "top 55%", end: "bottom 55%", scrub: 0.4 },
          },
        );
      });
    },
    { scope: containerRef },
  );

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Mobile auto-advance; restarts its count whenever a step is picked
  useEffect(() => {
    if (isDesktop || !isInView || PrefersReducedMotion()) return;
    const timer = setTimeout(() => setActiveIndex((index) => (index + 1) % data.steps.length), AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isDesktop, isInView, data.steps.length]);

  // Desktop click: scroll that step's row to the reading line so the scroll position and the stage agree
  const selectStep = (index: number) => {
    setActiveIndex(index);
    if (!isDesktop) return;
    const step = containerRef.current?.querySelector<HTMLElement>(`[data-flow-step="${index}"]`);
    if (!step) return;
    const top = step.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45;
    if (lenis) lenis.scrollTo(top, { immediate: PrefersReducedMotion() });
    else window.scrollTo({ top, behavior: PrefersReducedMotion() ? "auto" : "smooth" });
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
        className="pb-10! md:pb-16!"
        headerParentClass="tracking-tight"
        descriptionClass="max-w-170 text-(--skyai-voice-muted)"
      />

      <div className="skyphr-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        {/* Desktop: steps with a progress rail */}
        <div data-flow-steps className="relative hidden lg:block">
          <span aria-hidden="true" className="absolute top-12 bottom-12 left-7 w-px bg-(--skyai-lavender-border)">
            <span
              data-flow-rail-fill
              className="absolute inset-0 origin-top bg-(--cta-button-background)"
              style={{ transform: "scaleY(0)" }}
            />
          </span>
          <ol>
            {data.steps.map((step, index) => (
              <li key={step.time} className="flex min-h-[42vh] items-center">
                <SkyVoiceFlowStepItem
                  step={step}
                  index={index}
                  isActive={index === activeIndex}
                  onSelect={() => selectStep(index)}
                />
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-28 lg:h-fit lg:self-start lg:pt-[10vh]">
          {/* Mobile: a step bar picks the step; the active segment fills until the next auto-advance */}
          <div
            className="mb-4 grid grid-cols-5 gap-2 lg:hidden"
            role="group"
            aria-label={SKY_VOICE_CALL_FLOW_LABELS.steps}>
            {data.steps.map((step, index) => (
              <SkyVoiceFlowProgressTab
                // Remount restarts the fill whenever the timer restarts (step picked, or section back on screen)
                key={`${step.time}-${index === activeIndex ? `${activeIndex}-${isInView}` : "idle"}`}
                time={step.time}
                state={index < activeIndex ? "done" : index === activeIndex ? "active" : "upcoming"}
                duration={AUTO_ADVANCE_MS}
                isRunning={isInView}
                onSelect={() => selectStep(index)}
              />
            ))}
          </div>

          <SkyVoiceCallFlowStage
            data={data.stages}
            steps={data.steps}
            activeIndex={activeIndex}
            isAnimating={isInView}
          />

          {/* Mobile: the active step's copy under the stage. min-h keeps the page from jumping as steps change */}
          <div className="mt-5 min-h-40 lg:hidden" aria-live="polite">
            <p className="font-inter text-xs font-semibold tracking-wide text-(--cta-button-background) tabular-nums">
              {SKY_VOICE_CALL_FLOW_LABELS.stepOf(activeIndex + 1, data.steps.length)} · {activeStep.time}
            </p>
            <p className="mt-1.5 font-instrument-sans text-xl font-semibold tracking-tight text-(--text-main-color)">
              {activeStep.title}
            </p>
            <p className="mt-2 font-instrument-sans text-[15px] leading-6.5 text-(--skyai-voice-muted)">
              {activeStep.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceCallFlowSection;
