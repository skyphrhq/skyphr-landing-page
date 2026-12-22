import ChristmasSleigh from "@/app/components/christmasSleigh";
import { SPARKLE_PATH_D } from "@/app/components/common/sparkleIcon";
import { CHRISTMAS_PILL_FLIP } from "@/app/utils/constants/common.constant";
import { NormalizePath } from "@/app/utils/helpers/helper";
import Link from "next/link";
import { MouseEvent, useId, useRef } from "react";
import { twMerge } from "tailwind-merge";

const SKYAI_HREF = "/sky-ai";

const SNOWFLAKE_PATH_D =
  "M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5M3.6 10.4l3.4-.9-.9-3.4M20.4 13.6l-3.4.9.9 3.4M6.1 17.9l.9-3.4-3.4-.9M17.9 6.1l-.9 3.4 3.4.9";

export function SkyAiNavPill({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  const gradientId = `skyai-nav-sparkle-${useId().replace(/:/g, "")}`;
  const currentPath = NormalizePath(pathname);
  const isActive = currentPath === SKYAI_HREF || currentPath.startsWith(`${SKYAI_HREF}/`);

  const redFaceRef = useRef<HTMLSpanElement | null>(null);
  const rideRef = useRef<HTMLSpanElement | null>(null);
  const isFlippingRef = useRef(false);

  // Christmas season only: every hover flips the pill to its other colour (white <-> red) and it stays that way.
  // Santa's sleigh rides in from the right, pulling the new colour in behind it on a rope. One flip per hover, a hover
  // during a flip is ignored, mouse/trackpad only. Reduced motion: a quick cross-fade instead
  const handleMouseEnter = () => {
    const redFace = redFaceRef.current;
    const ride = rideRef.current;
    if (!redFace || !ride || isFlippingRef.current) return;
    if (!document.documentElement.hasAttribute("data-skyphr-christmas")) return;
    if (!window.matchMedia(CHRISTMAS_PILL_FLIP.HOVER_QUERY).matches) return;

    const isTurningRed = redFace.dataset.shown !== "true";
    isFlippingRef.current = true;

    // Commit the new colour to the DOM before dropping the animations, so the end frame never flickers
    const handleFinish = () => {
      redFace.dataset.shown = String(isTurningRed);
      redFace.getAnimations().forEach((animation) => animation.cancel());
      ride.getAnimations().forEach((animation) => animation.cancel());
      isFlippingRef.current = false;
    };

    if (window.matchMedia(CHRISTMAS_PILL_FLIP.REDUCED_MOTION_QUERY).matches) {
      redFace.animate([{ opacity: isTurningRed ? 0 : 1 }, { opacity: isTurningRed ? 1 : 0 }], {
        duration: CHRISTMAS_PILL_FLIP.FADE_MS,
        easing: "ease",
        fill: "forwards",
      }).onfinish = handleFinish;
      return;
    }

    // The ride (sleigh + rope) starts parked just right of the pill and drives to just past its left edge. The colour
    // boundary sits at the rope's end, so it follows the same travel: boundary = pill width + ride offset + ride width
    const pillWidth = redFace.offsetWidth;
    const rideWidth = ride.offsetWidth;
    const easing =
      getComputedStyle(document.documentElement).getPropertyValue("--ease-in-out").trim() ||
      CHRISTMAS_PILL_FLIP.FALLBACK_EASING;
    const timing: KeyframeAnimationOptions = { duration: CHRISTMAS_PILL_FLIP.DURATION_MS, easing, fill: "forwards" };

    ride.dataset.direction = isTurningRed ? "to-red" : "to-white";
    ride.animate(
      [{ transform: "translate3d(0, 0, 0)" }, { transform: `translate3d(${-(pillWidth + rideWidth)}px, 0, 0)` }],
      timing,
    );
    // Turning red: red fills in right of the boundary. Turning white: red only stays left of it
    redFace.animate(
      isTurningRed
        ? [{ clipPath: `inset(0 0 0 ${pillWidth + rideWidth}px)` }, { clipPath: "inset(0 0 0 0px)" }]
        : [{ clipPath: `inset(0 ${-rideWidth}px 0 0)` }, { clipPath: `inset(0 ${pillWidth}px 0 0)` }],
      timing,
    ).onfinish = handleFinish;
  };

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onNavigate();
    event.currentTarget.blur();
  };

  return (
    <li className={twMerge("skyphr-nav-item skyai-nav-item", isActive && "is-active")}>
      <Link
        href={SKYAI_HREF}
        title="SkyAI"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        aria-current={isActive ? "page" : undefined}
        className="skyai-nav-pill">
        <span className="skyai-nav-pill-inner px-5!">
          {/* Christmas season only: three tiny flakes drifting down inside the pill (app/styles/christmas.css) */}
          <span className="skyphr-christmas skyai-nav-pill-snow" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="skyai-nav-pill-text">SkyAI</span>
          <span className="skyai-nav-pill-sparkle-wrapper" aria-hidden="true">
            {/* Christmas season only: the sparkle becomes a slowly turning snowflake */}
            <svg viewBox="0 0 24 24" className="skyphr-christmas skyai-nav-pill-snowflake" focusable="false">
              <path
                d={SNOWFLAKE_PATH_D}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg viewBox="0 0 24 24" className="skyphr-christmas-off skyai-nav-pill-sparkle" focusable="false">
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3846da" />
                  <stop offset="100%" stopColor="#6974e2" />
                </linearGradient>
              </defs>
              <path d={SPARKLE_PATH_D} fill={`url(#${gradientId})`} />
            </svg>
          </span>
          {/* Christmas season only: the red face of the pill, the same content in white on red, revealed with clip-path */}
          <span ref={redFaceRef} className="skyphr-christmas skyai-nav-pill-red" aria-hidden="true">
            <span className="skyai-nav-pill-snow">
              <span />
              <span />
              <span />
            </span>
            <span className="skyai-nav-pill-red-text">SkyAI</span>
            <span className="skyai-nav-pill-sparkle-wrapper">
              <svg viewBox="0 0 24 24" className="skyai-nav-pill-snowflake" focusable="false">
                <path
                  d={SNOWFLAKE_PATH_D}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
          {/* Christmas season only: Santa's sleigh and its rope, which pull the new colour in on hover */}
          <span ref={rideRef} className="skyphr-christmas skyai-nav-pill-ride" aria-hidden="true">
            <ChristmasSleigh className="skyai-nav-pill-ride-sleigh" />
            <span className="skyai-nav-pill-ride-rope" />
          </span>
        </span>
      </Link>
    </li>
  );
}
