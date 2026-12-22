import { ImArrowUpRight2 } from "react-icons/im";
import { twMerge } from "tailwind-merge";

function CtaServiceButton({
  label,
  href,
  className,
  showArrow = true,
  theme = "white",
  size = "default",
}: {
  label: string;
  href: string;
  className?: string;
  showArrow?: boolean;
  theme?: "white" | "black";
  size?: "default" | "small";
}) {
  const isBlackTheme = theme === "black";
  const isSmall = size === "small";
  // Each label row is one button tall; hovering slides up by one row plus the gap-2 between rows
  const rowClassName = twMerge(
    "text-nowrap min-h-11.25 flex px-5 sm:px-8 items-center gap-5 w-full text-center",
    showArrow ? "justify-between" : "justify-center",
    isSmall && "min-h-8 px-3 sm:px-4 gap-2",
  );

  return (
    <a
      href={href}
      title={label}
      className={twMerge(
        // Press dips the whole pill (scale, both axes); the old hover:scale-x-105 stretched the label sideways
        "w-fit h-fit min-w-57.5 min-h-11.25 max-h-11.25 rounded-full font-bold font-instrument-sans overflow-hidden flex items-start justify-start text-sm md:text-base lg:text-lg group relative [transition:scale_160ms_var(--ease-out),color_300ms_ease] active:scale-[0.97]",
        isSmall && "min-w-0 min-h-8 max-h-8 font-semibold text-xs md:text-sm lg:text-sm",
        isBlackTheme
          ? "bg-(--root-black-color) text-(--root-white-color) hover:text-(--root-black-color)"
          : "bg-(--root-white-color) text-(--root-black-color) hover:text-(--root-white-color)",
        className,
      )}>
      <span
        className={twMerge(
          "flex flex-col gap-2 items-start justify-start group-hover:-translate-y-13.25 transition-[translate] duration-300 ease-(--ease-out) relative z-2 w-full",
          isSmall && "group-hover:-translate-y-10",
        )}>
        <span className={rowClassName}>
          <span>{label}</span>
          {showArrow && <ImArrowUpRight2 />}
        </span>
        <span className={rowClassName}>
          <span>{label}</span>
          {showArrow && <ImArrowUpRight2 />}
        </span>
      </span>
      <span
        className={twMerge(
          // Fill wipes in from the right edge with clip-path instead of animating width/min-width (layout every frame)
          "absolute inset-0 block rounded-full [clip-path:inset(0_0_0_100%_round_9999px)] group-hover:[clip-path:inset(0_0_0_0_round_9999px)] transition-[clip-path] duration-300 ease-(--ease-out) z-0",
        isBlackTheme ? "bg-(--root-white-color)" : "bg-(--root-black-color)",
        )}></span>
      {/* Outline drawn above the hover fill, so the fill's anti-aliased curved edge can't thicken the line at the rounded ends */}
      <span
        aria-hidden="true"
        className={twMerge(
          "absolute inset-0 rounded-full border pointer-events-none z-3",
          isBlackTheme ? "border-(--root-black-color)" : "border-(--root-white-color)",
        )}></span>
    </a>
  );
}

export default CtaServiceButton;
