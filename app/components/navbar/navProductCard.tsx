"use client";

import NavSkyLensPreview from "@/app/components/navbar/navSkyLensPreview";
import NavSkyPreview from "@/app/components/navbar/navSkyPreview";
import { gsap } from "@/app/lib/gsap";
import { NAV_CURRENT_PAGE_LABEL, NEW_TAB_SR_LABEL } from "@/app/utils/constants/common.constant";
import { IsNavItemActive } from "@/app/utils/helpers/helper";
import { NavProductCardInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Small icon tile next to the product name, tinted per theme
const ICON_THEME_CLASS_NAME = {
  NIGHT: "bg-linear-to-br from-(--skyai-voice-indigo) to-(--skyai-night-end)",
  INDIGO: "bg-linear-to-br from-(--skyai-voice-indigo) to-(--cta-button-background)",
};

// Pointer follow: smoothed so the light and the parallax trail the cursor a little instead of snapping to it
const FOLLOW = { duration: 0.6, ease: "power3.out" };

// One product in a mega panel category with panelLayout: "CARDS" (Products). Icon, name, description, theme and link
// come from the nav data (`logo`, when set, replaces the icon tile); the theme picks the live mini preview on top (NIGHT = Sky call, INDIGO = SkyLens audit).
// Arrows: → for a page on this site, ↗ only for a link that opens in a new tab (SkyLens).
// Hover (fine pointers only, no reduced motion): a soft light follows the cursor and the preview's floating pieces
// shift by their data-depth (parallax); the card lifts and the arrow after the name turns brand blue and slides forward. Press scales it down a
// touch. Border: a real 1px `border` (a Tailwind ring is a box-shadow, which the card's own shadow in globals.css would wipe
// out), periwinkle on hover. Active (you're on its page) = brand border + outline + "Current page" badge. Keyboard focus = a navy outline that also
// lifts the card.
function NavProductCard({ item, isPanelOpen, pathname, onNavigate, className }: NavProductCardInterface) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);
  const Icon = item?.icon;
  const theme = item?.cardTheme ?? "INDIGO";
  const isActive = IsNavItemActive(item, pathname);
  const isExternal = item?.target === "_blank";
  const ArrowIcon = isExternal ? LuArrowUpRight : LuArrowRight;

  useEffect(() => {
    const card = cardRef.current;
    const light = lightRef.current;
    if (!card || !light) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = Array.from(card.querySelectorAll<HTMLElement>("[data-depth]")).map((element) => ({
      element,
      depth: Number(element.dataset.depth) || 0,
      moveX: gsap.quickTo(element, "x", FOLLOW),
      moveY: gsap.quickTo(element, "y", FOLLOW),
    }));
    const lightX = gsap.quickTo(light, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const lightY = gsap.quickTo(light, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const handleMove = (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      lightX(x);
      lightY(y);
      const offsetX = x / rect.width - 0.5;
      const offsetY = y / rect.height - 0.5;
      layers.forEach((layer) => {
        layer.moveX(offsetX * layer.depth);
        layer.moveY(offsetY * layer.depth);
      });
    };
    const handleLeave = () => layers.forEach((layer) => (layer.moveX(0), layer.moveY(0)));

    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", handleLeave);

    return () => {
      card.removeEventListener("pointermove", handleMove);
      card.removeEventListener("pointerleave", handleLeave);
      gsap.killTweensOf([light, ...layers.map((layer) => layer.element)]);
    };
  }, []);

  return (
    <Link
      ref={cardRef}
      href={item?.href}
      target={item?.target}
      rel={isExternal ? "noopener noreferrer" : undefined}
      title={item?.label}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={twMerge(
        "skyphr-nav-product-card group relative isolate flex h-full flex-col overflow-hidden rounded-[22px] border border-(--border-color) bg-(--skyai-lavender-bg) p-2 transition-[translate,scale,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-(--skyai-voice-haze) active:scale-[0.985] focus-visible:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-(--skyai-navy) motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0 motion-reduce:active:scale-100",
        isActive && "border-(--cta-button-background) outline-1 outline-(--cta-button-background)",
        className,
      )}>
      {/* Cursor light: positioned with GSAP (transform only), shown on hover */}
      <span
        ref={lightRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 -mt-32 -ml-32 size-64 rounded-full bg-(--root-white-color)/80 opacity-0 mix-blend-overlay blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative h-40 overflow-hidden rounded-2xl ring-1 ring-(--skyai-lavender-border)">
        {theme === "NIGHT" ? <NavSkyPreview isActive={isPanelOpen} /> : <NavSkyLensPreview isActive={isPanelOpen} />}
        {isActive ? (
          // Visual only: the link's aria-current="page" already tells screen readers
          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 rounded-full bg-(--cta-button-background) px-2.5 py-1 font-instrument-sans text-xs font-semibold text-(--root-white-color)">
            {NAV_CURRENT_PAGE_LABEL}
          </span>
        ) : null}
      </div>

      <div className="flex-1 px-3 pt-4 pb-2">
        <div>
          <div className="flex items-center gap-2.5">
            {item?.logo ? (
              <Image
                src={item.logo}
                alt=""
                aria-hidden="true"
                // Eager + unoptimized: a 1 KB logo inside a dropdown that is hidden on load; lazy loading left it blank
                loading="eager"
                unoptimized
                className="size-7 shrink-0 rounded-lg shadow-sm"
              />
            ) : Icon ? (
              <span
                aria-hidden="true"
                className={twMerge(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg text-sm text-(--root-white-color) shadow-sm",
                  ICON_THEME_CLASS_NAME[theme],
                )}>
                <Icon />
              </span>
            ) : null}
            <p className="font-instrument-sans text-lg font-semibold tracking-tight text-(--text-main-color)">
              {item?.label}
              {isExternal ? <span className="sr-only"> {NEW_TAB_SR_LABEL}</span> : null}
            </p>
            {/* Arrow right after the name: muted at rest, brand blue and nudged forward on hover */}
            <ArrowIcon
              aria-hidden="true"
              className={twMerge(
                "size-4 shrink-0 text-(--text-secondary-color) transition-[color,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-(--cta-button-background) motion-reduce:transition-colors",
                isExternal
                  ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-0"
                  : "group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0",
              )}
            />
          </div>
          {item?.description ? (
            <p className="pt-1.5 font-instrument-sans text-sm leading-5 text-(--text-secondary-color)">
              {item.description}
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export default NavProductCard;
