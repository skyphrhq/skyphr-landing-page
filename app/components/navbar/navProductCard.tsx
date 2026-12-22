import NavProductScanBars from "@/app/components/navbar/navProductScanBars";
import SkyVoiceWaveBars from "@/app/components/skyVoiceWaveBars";
import { NAV_CURRENT_PAGE_LABEL, NEW_TAB_SR_LABEL } from "@/app/utils/constants/common.constant";
import { IsNavItemActive } from "@/app/utils/helpers/helper";
import { NavProductCardInterface } from "@/app/utils/interface/common.interface";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Gradient per card theme. The darkest stop sits behind the text (bottom-left) so white copy keeps AA contrast;
// the lighter stop only reaches the corner behind the icon and arrow
const CARD_THEME_CLASS_NAME = {
  NIGHT: "bg-linear-to-br from-(--skyai-night-start) to-(--skyai-night-end)",
  INDIGO: "bg-linear-to-tr from-(--cta-button-background) via-(--cta-button-background) to-(--skyai-voice-indigo)",
};

// One product in a mega panel category with panelLayout: "CARDS" (Products). Icon, name, description, theme and link
// all come from the nav data. Arrows: → for a page on this site, ↗ only for a link that opens in a new tab (SkyLens).
// Active (you're on its page) = light ring + "Current page" badge; hover = the card lifts and its glow grows.
// Keyboard focus = a navy outline (high contrast on white, unlike the brand blue of the card itself), offset past the
// active ring so both show on a focused current-page card; focus also lifts the card like hover does.
function NavProductCard({ item, isPanelOpen, pathname, onNavigate, className }: NavProductCardInterface) {
  const Icon = item?.icon;
  const theme = item?.cardTheme ?? "INDIGO";
  const isActive = IsNavItemActive(item, pathname);
  const isExternal = item?.target === "_blank";
  const ArrowIcon = isExternal ? LuArrowUpRight : LuArrowRight;

  return (
    <Link
      href={item?.href}
      target={item?.target}
      rel={isExternal ? "noopener noreferrer" : undefined}
      title={item?.label}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={twMerge(
        "group relative isolate flex h-full min-h-48 flex-col gap-5 overflow-hidden rounded-2xl p-6 text-(--root-white-color) shadow-md transition-[translate,box-shadow] duration-300 ease-(--ease-out) hover:-translate-y-0.5 hover:shadow-xl motion-reduce:hover:translate-y-0 focus-visible:-translate-y-0.5 focus-visible:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-5 focus-visible:outline-(--skyai-navy) motion-reduce:focus-visible:translate-y-0",
        CARD_THEME_CLASS_NAME[theme],
        isActive && "ring-2 ring-(--skyai-voice-haze) ring-offset-2 ring-offset-(--root-white-color)",
        className,
      )}>
      {/* Decoration: a soft glow in the corner and the product icon, oversized and faded, behind the content */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-12 -z-10 size-48 rounded-full bg-(--skyai-voice-periwinkle)/40 blur-3xl transition-transform duration-500 group-hover:scale-125"
      />
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -bottom-8 -z-10 size-40 -rotate-12 text-(--root-white-color)/10 transition-transform duration-500 group-hover:rotate-0"
        />
      ) : null}

      <div className="flex items-start justify-between gap-4">
        {Icon ? (
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-(--root-white-color)/25 bg-(--root-white-color)/15 text-xl backdrop-blur-sm">
            <Icon />
          </span>
        ) : null}
        {isActive ? (
          // Visual only: the link's aria-current="page" already tells screen readers
          <span
            aria-hidden="true"
            className="ml-auto rounded-full bg-(--root-white-color) px-2.5 py-1 font-instrument-sans text-xs font-semibold text-(--cta-button-background)">
            {NAV_CURRENT_PAGE_LABEL}
          </span>
        ) : null}
        <ArrowIcon
          aria-hidden="true"
          className="shrink-0 text-lg text-(--root-white-color)/80 transition-[translate,color] duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:text-(--root-white-color)"
        />
      </div>

      {theme === "NIGHT" ? (
        <SkyVoiceWaveBars
          tone="sky"
          isActive={isPanelOpen}
          className="skyai-voice-bars-calm skyai-voice-bars-light mt-0 h-7"
        />
      ) : (
        <NavProductScanBars isActive={isPanelOpen} />
      )}

      <div className="mt-auto">
        <p className="font-instrument-sans text-xl font-semibold">
          {item?.label}
          {isExternal ? <span className="sr-only"> {NEW_TAB_SR_LABEL}</span> : null}
        </p>
        {item?.description ? (
          <p className="pt-1 font-instrument-sans text-sm text-(--root-white-color)/85">{item.description}</p>
        ) : null}
      </div>
    </Link>
  );
}

export default NavProductCard;
