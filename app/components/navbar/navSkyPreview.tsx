import SkyVoiceWaveBars from "@/app/components/skyVoiceWaveBars";
import { NAV_PRODUCT_PREVIEW_LABELS, SKY_VOICE_ORB_VIDEO } from "@/app/utils/constants/common.constant";
import { NavProductPreviewInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import { LuCheck } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

const RING_DELAYS = ["0s", "1.2s", "2.4s"];

// Mini Sky call on the navbar product card: Sky's orb (the video's poster frame, no 3.5 MB video in the navbar), still,
// with call rings rippling out, a "Live call" chip with Sky's voice bars, and a booking toast that pops in on a
// loop. Floating pieces carry data-depth so NavProductCard can move them with the pointer (parallax).
// Motion runs only while the panel is open (.is-active) and stops for prefers-reduced-motion
function NavSkyPreview({ isActive, className }: NavProductPreviewInterface) {
  const labels = NAV_PRODUCT_PREVIEW_LABELS.SKY;

  return (
    <div
      aria-hidden="true"
      className={twMerge("skyphr-nav-sky-preview absolute inset-0", isActive && "is-active", className)}>
      <span className="absolute inset-0 bg-linear-to-b from-(--skyai-voice-bg-mid) to-(--skyai-voice-lilac)" />
      <span className="skyphr-nav-product-dots absolute inset-0" />

      <div data-depth="8" className="absolute top-1/2 left-1/2 -mt-11 -ml-11 size-22">
        {RING_DELAYS.map((delay) => (
          <span key={delay} className="skyphr-nav-sky-ring" style={{ animationDelay: delay }} />
        ))}
        <span className="absolute -inset-5 rounded-full bg-(--skyai-voice-indigo)/25 blur-2xl" />
        <div className="absolute inset-0 overflow-hidden rounded-full shadow-lg">
          {SKY_VOICE_ORB_VIDEO.poster ? (
            <Image
              src={SKY_VOICE_ORB_VIDEO.poster}
              alt=""
              fill
              sizes="88px"
              className="skyai-voice-orb-video scale-125 object-cover"
            />
          ) : null}
        </div>
      </div>

      <div
        data-depth="16"
        className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full bg-(--root-white-color)/90 py-1.5 pr-3 pl-2.5 shadow-sm ring-1 ring-(--skyai-lavender-border) backdrop-blur-sm">
        <span className="size-1.5 rounded-full bg-(--skyai-voice-green-bright) skyai-voice-blink" />
        <span className="font-inter text-[11px] font-semibold text-(--text-main-color)">{labels.LIVE}</span>
        <SkyVoiceWaveBars tone="sky" isActive={isActive} className="mt-0 h-3.5 gap-0.5" />
      </div>

      <div
        data-depth="24"
        className="skyphr-nav-sky-booked absolute right-3.5 bottom-3.5 flex items-center gap-2 rounded-xl bg-(--root-white-color) py-2 pr-3 pl-2 shadow-md ring-1 ring-(--skyai-voice-success-border)">
        <span className="flex size-5 items-center justify-center rounded-full bg-(--skyai-voice-green) text-xs text-(--root-white-color)">
          <LuCheck />
        </span>
        <span className="font-inter text-xs font-semibold text-(--skyai-voice-success-text)">{labels.BOOKED}</span>
      </div>
    </div>
  );
}

export default NavSkyPreview;
