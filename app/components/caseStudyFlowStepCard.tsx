import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyFlowStepCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// A step on the vertical rail. The section scrubs one timeline down the whole rail: this number circle fills top to
// bottom, then the rail's progress (with a dot at its tip) runs down to the next circle, and so on to the last step.
// The highlighted (last) step is a blue card; its number fills the same way when the progress reaches it
function CaseStudyFlowStepCard({ data, index, isLast = false, className }: CaseStudyFlowStepCardInterface) {
  return (
    <li
      // Earlier cards sit above later ones so each rail segment paints over the next card's top padding
      style={{ zIndex: 20 - index }}
      className={twMerge(
        "case-study-flow-step relative flex gap-4 border px-4 py-5 sm:gap-5 sm:px-5",
        COMMON_BORDER_RADIUS,
        data.isHighlighted
          ? "border-(--cta-button-background) bg-(--cta-button-background)"
          : "border-(--border-color) bg-(--root-white-color)",
        className,
      )}>
      <div className="relative flex shrink-0 flex-col items-center">
        <span
          aria-hidden="true"
          className={twMerge(
            "case-study-flow-number relative z-10 flex size-11 items-center justify-center overflow-hidden rounded-full border bg-(--root-white-color) font-instrument-sans text-sm font-bold sm:size-12",
            data.isHighlighted ? "border-(--root-white-color)" : "border-(--border-color)",
          )}>
          {/* The fill grows from the top of the circle (the section tweens its height) */}
          <span className="case-study-flow-fill absolute inset-x-0 top-0 h-0 bg-(--flow-step-active-bg)" />
          <span
            className={twMerge(
              "case-study-flow-number-text relative",
              data.isHighlighted ? "text-(--cta-button-background)" : "text-(--text-main-color)",
            )}>
            {String(index + 1).padStart(2, "0")}
          </span>
        </span>

        {/* Runs from under this circle to the top of the next one: the rest of this column plus 70px (20px bottom
            padding + 1px border + 28px space-y-7 gap + 1px border + 20px top padding) minus the circle (44px, 48px from sm).
            The track is static; the section tweens the progress's height from 0 to 100% */}
        {!isLast && (
          <span
            aria-hidden="true"
            className="case-study-flow-track absolute left-1/2 top-11 h-[calc(100%+26px)] w-0.5 -translate-x-1/2 rounded-full bg-(--border-color) sm:top-12 sm:h-[calc(100%+22px)]">
            <span className="case-study-flow-progress relative block h-0 w-full rounded-full bg-(--flow-step-active-bg)">
              <span className="case-study-flow-progress-dot absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-(--flow-step-active-bg) opacity-0" />
            </span>
          </span>
        )}
      </div>

      <div className="min-w-0 pb-1">
        <h3
          className={twMerge(
            "font-instrument-sans text-lg font-bold leading-snug md:text-xl",
            data.isHighlighted ? "text-(--root-white-color)" : "text-(--text-main-color)",
          )}>
          {data.title}
        </h3>
        <p
          className={twMerge(
            "mt-2 font-instrument-sans text-sm leading-6 md:text-base md:leading-7",
            data.isHighlighted ? "text-(--text-white-color)" : "text-(--text-secondary-color)",
          )}>
          {data.description}
        </p>
      </div>
    </li>
  );
}

export default CaseStudyFlowStepCard;
