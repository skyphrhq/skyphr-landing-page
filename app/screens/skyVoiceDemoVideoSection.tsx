"use client";
import SkyVoiceDemoVideo from "@/app/components/skyVoiceDemoVideo";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import {
  SKY_VOICE_DEMO_VIDEO_EXPAND_MIN_WIDTH,
  SKY_VOICE_DEMO_VIDEO_MINI,
} from "@/app/utils/constants/common.constant";
import { SkyVoiceDemoVideoSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

// Product video right after the /ai-voice-agent hero, no title or text.
// Below 1200px (and with reduced motion) it's a plain 16:9 card in the container.
// From 1200px it starts as a mini player in the bottom-right corner of the screen (SKY_VOICE_DEMO_VIDEO_MINI) and,
// as the page scrolls, grows to its slot's final place (container width, capped so the whole video fits on screen
// under the navbar), arriving when the slot is centred on screen; from there it sits in the slot and scrolls on.
// No jitter: while growing, the layer is position: fixed and its transform depends only on the scroll progress, never
// on the scroll position, so the browser keeps it still on screen while the page scrolls (reading scrollY each frame
// lagged one frame behind Lenis and made it shake). Only a transform changes per update (GPU-composited).
// Updates come from Lenis's scroll event (same frame the page moves; ScrollTrigger's onUpdate is a frame later, which
// made the hand-off into the slot hitch). ScrollTrigger still measures start/end and covers scrolling without Lenis.
function SkyVoiceDemoVideoSection({ data, classNames }: SkyVoiceDemoVideoSectionInterface) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  // Set while the floating player is active (1200px+, motion allowed); renders for a given scroll position
  const renderAtScrollRef = useRef<((scroll: number) => void) | null>(null);

  useLenis((lenis) => renderAtScrollRef.current?.(lenis.scroll));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        `(min-width: ${SKY_VOICE_DEMO_VIDEO_EXPAND_MIN_WIDTH}px) and (prefers-reduced-motion: no-preference)`,
        () => {
          const slot = slotRef.current;
          const layer = layerRef.current;
          if (!slot || !layer) return;
          const ease = gsap.parseEase("power1.inOut");
          const control = layer.querySelector<HTMLElement>("[data-sky-demo-video-control]");
          // Slot size and left edge, re-read on every refresh (load, resize). Its final top is computed (centred)
          const slotSize = { left: 0, width: 1, height: 1 };
          let isFloating = false;

          function MeasureSlot() {
            const slotBox = slot!.getBoundingClientRect();
            slotSize.left = slotBox.left;
            slotSize.width = slotBox.width;
            slotSize.height = slotBox.height;
            if (isFloating) {
              layer!.style.width = `${slotSize.width}px`;
              layer!.style.height = `${slotSize.height}px`;
            }
          }

          // Fixed to the screen, full slot size, moved and scaled from the top-left corner
          function SetFloating(floating: boolean) {
            if (floating === isFloating) return;
            isFloating = floating;
            if (floating) {
              Object.assign(layer!.style, {
                position: "fixed",
                inset: "auto",
                left: "0px",
                top: "0px",
                width: `${slotSize.width}px`,
                height: `${slotSize.height}px`,
                transformOrigin: "0 0",
                willChange: "transform",
              });
            } else {
              ClearLayerStyles();
            }
          }

          function ClearLayerStyles() {
            ["position", "inset", "left", "top", "width", "height", "transform", "transform-origin", "will-change"].forEach(
              (property) => layer!.style.removeProperty(property),
            );
            control?.style.removeProperty("transform");
          }

          // Progress 1 = arrived: back in the slot (plain CSS), scrolling with the page.
          // Below 1: between the mini rect (bottom-right corner) and the slot's final, centred rect
          function Render(progress: number) {
            if (progress >= 1) {
              SetFloating(false);
              return;
            }
            SetFloating(true);
            const eased = ease(progress);
            const { left: slotLeft, width: slotWidth, height: slotHeight } = slotSize;
            const miniWidth = SKY_VOICE_DEMO_VIDEO_MINI.width;
            const miniHeight = (miniWidth * slotHeight) / slotWidth;
            const miniLeft = window.innerWidth - SKY_VOICE_DEMO_VIDEO_MINI.offset - miniWidth;
            const miniTop = window.innerHeight - SKY_VOICE_DEMO_VIDEO_MINI.offset - miniHeight;

            const scale = gsap.utils.interpolate(miniWidth / slotWidth, 1, eased);
            const left = gsap.utils.interpolate(miniLeft, slotLeft, eased);
            const top = gsap.utils.interpolate(miniTop, (window.innerHeight - slotHeight) / 2, eased);
            layer!.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scale})`;
            // Keep the pause button its normal size while the player is scaled down
            if (control) control.style.transform = `scale(${1 / scale})`;
          }

          const trigger = ScrollTrigger.create({
            start: 0,
            trigger: slot,
            end: "center center",
            onUpdate: (self) => Render(self.progress),
            onRefreshInit: () => SetFloating(false),
            onRefresh: (self) => {
              MeasureSlot();
              Render(self.progress);
            },
          });
          MeasureSlot();
          Render(trigger.progress);
          renderAtScrollRef.current = (scroll) =>
            Render(gsap.utils.clamp(0, 1, (scroll - trigger.start) / Math.max(1, trigger.end - trigger.start)));

          // Back to the plain card (in-slot, CSS-sized) below 1200px or with reduced motion
          return () => {
            renderAtScrollRef.current = null;
            trigger.kill();
            isFloating = false;
            ClearLayerStyles();
          };
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    // No overflow-hidden or transform here or on the page wrappers: the player is fixed to the screen until it arrives
    <div ref={sectionRef} id={data.id} className={twMerge("relative w-full pb-16 md:pb-20 xlg:py-24", classNames)}>
      <div className="skyphr-container">
        {/* From 1200px the slot is as wide as the container but no taller than the screen minus the navbar and a
            margin, so the arrived video is fully visible */}
        <div
          ref={slotRef}
          className="relative mx-auto aspect-video w-full xlg:w-[min(100%,calc((100svh-15rem)*16/9))]">
          {/* Gradient shows behind the video (and alone until a video is added) */}
          <div
            ref={layerRef}
            className="absolute inset-0 z-40 overflow-hidden rounded-2xl bg-linear-to-br from-(--skyai-night-start) to-(--skyai-night-end) shadow-2xl xlg:rounded-3xl">
            {data.video ? (
              <SkyVoiceDemoVideo data={data.video} pauseLabel={data.pauseLabel} playLabel={data.playLabel} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceDemoVideoSection;
