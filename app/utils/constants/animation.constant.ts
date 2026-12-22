import { CreateScrollTrigger, PrefersReducedMotion } from "@/app/utils/helpers/helper";
import { ANIMATION_DIRECTION } from "@/app/utils/interface/common.interface";

// Scroll reveal: opacity + a short rise only. No `filter: blur()`: it repaints every frame and is the
// expensive part of a reveal, especially on mobile while Lenis is scrolling.
export const COMMON_REVEL_ANIMATION: { FROM: gsap.TweenVars; TO: gsap.TweenVars } = {
  FROM: {
    y: 24,
    opacity: 0,
  },
  TO: {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: "power3.out",
    stagger: 0.1,
  },
};

// Above-the-fold hero entrance runs in CSS (`.skyphr-hero-rise` / `.skyphr-hero-fade` in app/styles/animation.css), so it
// starts on first paint instead of after hydration. This picks the stagger step (70ms each, capped at 6) in reading order.
export const HERO_REVEAL_DELAY_CLASS = (order: number) =>
  order > 0 ? `skyphr-hero-delay-${Math.min(Math.round(order), 6)}` : "";

export const COMMON_SCROLL_TRIGGER_ANIMATION = ({
  trigger,
  start = "top 80%",
  end = "bottom top",
  markers = false,
  stagger = 0.1,
}: {
  trigger: Element | string;
  start?: string;
  end?: string;
  markers?: boolean;
  stagger?: number;
}): { FROM: gsap.TweenVars; TO: gsap.TweenVars } => {
  const reduceMotion = typeof window !== "undefined" && PrefersReducedMotion();

  return {
    // Reduced motion: a gentle fade, no movement
    FROM: reduceMotion ? { opacity: 0 } : { ...COMMON_REVEL_ANIMATION.FROM },
    TO: {
      ...COMMON_REVEL_ANIMATION.TO,
      ...(reduceMotion && { duration: 0.3 }),
      stagger: stagger || 0.1,
      scrollTrigger: CreateScrollTrigger({
        trigger: trigger,
        start: start,
        end: end,
        markers: markers,
      }),
    },
  };
};
// /ai-voice-agent call flow: stage elements rise in; each element sets its own delay with `data-flow-delay`
export const SKY_VOICE_CALL_FLOW_STAGE_ANIMATION: { FROM: gsap.TweenVars; TO: gsap.TweenVars } = {
  FROM: {
    y: 12,
    scale: 0.98,
    opacity: 0,
    filter: "blur(4px)",
  },
  TO: {
    y: 0,
    scale: 1,
    opacity: 1,
    filter: "blur(0px)",
    clearProps: "filter",
    duration: 0.6,
    ease: "expo.out",
    delay: (_index: number, target: HTMLElement) => Number(target.dataset.flowDelay ?? 0),
  },
};

export const ABOUT_US_CARD_ANIMATION_CLASS = (direction: ANIMATION_DIRECTION) => {
  switch (direction) {
    case "TOP_LEFT":
      return "origin-bottom-right";
    case "TOP_RIGHT":
      return "origin-bottom-left";
    case "BOTTOM_LEFT":
      return "origin-top-right";
    case "BOTTOM_RIGHT":
      return "origin-top-left";
  }
};
