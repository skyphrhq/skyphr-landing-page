import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyIconCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Icon tile + index on top, then the copy. DARK: black card with a brand glow that grows on hover;
// LIGHT: white card whose icon tile fills brand blue and top bar draws in on hover
function CaseStudyIconCard({ data, index, theme = "LIGHT", className }: CaseStudyIconCardInterface) {
  const isDark = theme === "DARK";

  return (
    <article
      className={twMerge(
        "group relative h-full flex flex-col gap-4 overflow-hidden border p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 md:p-8",
        COMMON_BORDER_RADIUS,
        isDark
          ? "border-(--root-white-color)/10 bg-(--root-black-color) hover:border-(--bg-blue-shade)/60"
          : "border-(--border-color) bg-(--root-white-color) hover:border-(--cta-button-background)",
        className,
      )}>
      {isDark ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-(--cta-button-background)/30 blur-3xl transition-[scale,opacity] duration-500 opacity-60 group-hover:scale-150 group-hover:opacity-100"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-(--cta-button-background) to-(--bg-blue-shade) transition-transform duration-500 group-hover:scale-x-100"
        />
      )}

      <div className="relative flex items-center justify-between gap-4">
        {data.icon && (
          <span
            aria-hidden="true"
            className={twMerge(
              "flex size-12 items-center justify-center rounded-xl text-2xl transition-colors duration-300",
              isDark
                ? "bg-(--cta-button-background) text-(--root-white-color)"
                : "bg-(--cta-button-background)/10 text-(--cta-button-background) group-hover:bg-(--cta-button-background) group-hover:text-(--root-white-color)",
            )}>
            {data.icon}
          </span>
        )}
        <span
          aria-hidden="true"
          className={twMerge(
            "font-inter text-xs font-semibold tracking-widest",
            isDark ? "text-(--footer-links-color)" : "text-(--text-secondary-color)",
          )}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3
        className={twMerge(
          "relative pt-2 font-instrument-sans text-lg font-semibold leading-snug tracking-tight md:text-xl",
          isDark ? "text-(--root-white-color)" : "text-(--text-main-color)",
        )}>
        {data.title}
      </h3>
      <p
        className={twMerge(
          "relative font-inter text-sm leading-6 md:text-base md:leading-7",
          isDark ? "text-(--footer-links-color)" : "text-(--text-secondary-color)",
        )}>
        {data.description}
      </p>
    </article>
  );
}

export default CaseStudyIconCard;
