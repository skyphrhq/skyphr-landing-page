"use client";
import SkyVoiceOrb from "@/app/components/skyVoiceOrb";
import SkyVoiceWaveBars from "@/app/components/skyVoiceWaveBars";
import { SkyVoiceSpotlightOrbInterface } from "@/app/utils/interface/common.interface";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

const RING_DELAYS = ["0s", "1.2s", "2.4s"];

// Sky's orb with rings rippling out of it (a call ringing), the live label and Sky's voice bars
function SkyVoiceSpotlightOrb({ sky, liveLabel, className }: SkyVoiceSpotlightOrbInterface) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className={twMerge("flex items-center gap-4 sm:gap-5", className)}>
      <div className="relative size-20 shrink-0 sm:size-24">
        {RING_DELAYS.map((delay) => (
          <span key={delay} aria-hidden="true" className="skyai-voice-spotlight-ring" style={{ animationDelay: delay }} />
        ))}
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-(--skyai-voice-indigo)/40 blur-2xl"
        />
        <div className="absolute inset-0 overflow-hidden rounded-full">
          <SkyVoiceOrb reducedMotion={reducedMotion} />
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="font-instrument-sans text-lg font-bold tracking-tight text-(--root-white-color)">{sky.name}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--skyai-voice-red)/15 px-2.5 py-0.5 font-inter text-[11px] font-semibold uppercase tracking-wider text-(--skyai-voice-red-light)">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-(--skyai-voice-red-light) skyai-voice-blink" />
            {liveLabel}
          </span>
        </div>
        <p className="font-inter text-sm text-(--skyai-periwinkle-light)">{sky.role}</p>
        <SkyVoiceWaveBars tone="sky" isActive className="skyai-voice-bars-light" />
      </div>
    </div>
  );
}

export default SkyVoiceSpotlightOrb;
