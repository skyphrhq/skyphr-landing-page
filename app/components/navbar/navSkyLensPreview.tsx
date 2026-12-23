import { NAV_PRODUCT_PREVIEW_LABELS } from "@/app/utils/constants/common.constant";
import { NavProductPreviewInterface } from "@/app/utils/interface/common.interface";
import { CSSProperties } from "react";
import { LuLock } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Mini SkyLens audit on the navbar product card: a browser window with a skeleton page and a scan beam sweeping down
// it, and a floating report whose score rings fill up when the panel opens (staggered). Floating pieces carry
// data-depth so NavProductCard can move them with the pointer (parallax).
// Motion runs only while the panel is open (.is-active); reduced motion shows the rings already filled, no beam
function NavSkyLensPreview({ isActive, className }: NavProductPreviewInterface) {
  const labels = NAV_PRODUCT_PREVIEW_LABELS.SKY_LENS;

  return (
    <div
      aria-hidden="true"
      className={twMerge("skyphr-nav-lens-preview absolute inset-0", isActive && "is-active", className)}>
      <span className="absolute inset-0 bg-linear-to-b from-(--skyai-lavender-soft) to-(--skyai-periwinkle-light)" />
      <span className="skyphr-nav-product-dots absolute inset-0" />

      <div
        data-depth="8"
        className="absolute top-5 right-20 bottom-0 left-5 overflow-hidden rounded-t-xl bg-(--root-white-color) shadow-lg ring-1 ring-(--skyai-lavender-border)">
        <div className="flex items-center gap-2 border-b border-(--skyai-lavender-border) px-3 py-2">
          <span className="flex gap-1">
            <span className="size-1.5 rounded-full bg-(--skyai-voice-idle)" />
            <span className="size-1.5 rounded-full bg-(--skyai-voice-idle)" />
            <span className="size-1.5 rounded-full bg-(--skyai-voice-idle)" />
          </span>
          <span className="flex items-center gap-1 rounded-md bg-(--skyai-lavender-bg) px-2 py-0.5 font-inter text-[10px] text-(--text-secondary-color)">
            <LuLock className="text-[9px]" />
            {labels.URL}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3">
          <span className="h-3 w-3/5 rounded-full bg-(--skyai-lavender-soft)" />
          <span className="h-1.5 w-4/5 rounded-full bg-(--skyai-lavender-soft)" />
          <span className="h-1.5 w-2/3 rounded-full bg-(--skyai-lavender-soft)" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            <span className="h-9 rounded-md bg-(--skyai-lavender-bg) ring-1 ring-(--skyai-lavender-border)" />
            <span className="h-9 rounded-md bg-(--skyai-lavender-bg) ring-1 ring-(--skyai-lavender-border)" />
            <span className="h-9 rounded-md bg-(--skyai-lavender-bg) ring-1 ring-(--skyai-lavender-border)" />
          </div>
        </div>
        <span className="skyphr-nav-lens-beam absolute inset-x-0 top-0 h-8 border-b-2 border-(--cta-button-background)/60 bg-linear-to-b from-transparent to-(--cta-button-background)/15" />
      </div>

      <div
        data-depth="22"
        className="absolute right-3 bottom-4 flex gap-2.5 rounded-xl bg-(--root-white-color) p-2.5 shadow-lg ring-1 ring-(--skyai-lavender-border)">
        {labels.SCORES.map((score, index) => (
          <div key={score.LABEL} className="flex flex-col items-center gap-1">
            <div className="relative size-9">
              <svg viewBox="0 0 36 36" className="size-full -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3" className="stroke-(--skyai-lavender-soft)" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  className="skyphr-nav-lens-ring stroke-(--skyai-voice-green-bright)"
                  style={
                    {
                      "--score": score.VALUE,
                      transitionDelay: `${index * 90 + 150}ms`,
                    } as CSSProperties
                  }
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-inter text-[10px] font-bold text-(--text-main-color)">
                {score.VALUE}
              </span>
            </div>
            <span className="font-inter text-[9px] font-medium text-(--text-secondary-color)">{score.LABEL}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NavSkyLensPreview;
