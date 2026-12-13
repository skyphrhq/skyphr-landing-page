import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyFlowStepCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// A node on the vertical rail + the step card; the rail runs down to the next node, so the steps read as one flow
function CaseStudyFlowStepCard({ data, index, isLast = false, className }: CaseStudyFlowStepCardInterface) {
  return (
    <li className={twMerge("group grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 md:gap-x-6", className)}>
      <div className="flex flex-col items-center">
        <span
          aria-hidden="true"
          className={twMerge(
            "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 font-instrument-sans text-sm font-bold transition-colors duration-300 md:size-14 md:text-base",
            data.isHighlighted
              ? "border-(--cta-button-background) bg-(--cta-button-background) text-(--root-white-color)"
              : "border-(--cta-button-background) bg-(--root-white-color) text-(--cta-button-background) group-hover:bg-(--cta-button-background) group-hover:text-(--root-white-color)",
          )}>
          {String(index + 1).padStart(2, "0")}
        </span>
        {!isLast && (
          <span
            aria-hidden="true"
            className="w-0.5 flex-1 bg-linear-to-b from-(--cta-button-background) to-(--border-color)"
          />
        )}
      </div>

      <article
        className={twMerge(
          "grid grid-cols-1 gap-2 border p-5 transition-[translate,border-color] duration-300 group-hover:translate-x-1 md:p-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-10",
          COMMON_BORDER_RADIUS,
          !isLast && "mb-4 lg:mb-5",
          data.isHighlighted
            ? "border-(--cta-button-background) bg-(--cta-button-background)"
            : "border-(--border-color) bg-(--root-white-color) group-hover:border-(--cta-button-background)",
        )}>
        <h3
          className={twMerge(
            "font-instrument-sans text-lg font-semibold leading-snug tracking-tight md:text-xl",
            data.isHighlighted ? "text-(--root-white-color)" : "text-(--text-main-color)",
          )}>
          {data.title}
        </h3>
        <p
          className={twMerge(
            "font-inter text-sm leading-6",
            data.isHighlighted ? "text-(--text-white-color)" : "text-(--text-secondary-color)",
          )}>
          {data.description}
        </p>
      </article>
    </li>
  );
}

export default CaseStudyFlowStepCard;
