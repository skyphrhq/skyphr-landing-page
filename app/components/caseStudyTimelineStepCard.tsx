import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyTimelineStepCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One timeline step: the numbered node sits on the section's line (left rail on mobile, centre line from lg),
// the card sits beside it, alternating sides on desktop
function CaseStudyTimelineStepCard({ data, index, side, className }: CaseStudyTimelineStepCardInterface) {
  return (
    <li className={twMerge("group relative grid grid-cols-1 pl-14 lg:grid-cols-2 lg:gap-x-20 lg:pl-0", className)}>
      <span
        aria-hidden="true"
        className="absolute top-5 left-5 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-(--cta-button-background) bg-(--root-white-color) font-instrument-sans text-sm font-bold text-(--cta-button-background) transition-colors duration-300 group-hover:bg-(--cta-button-background) group-hover:text-(--root-white-color) md:top-7 lg:left-1/2">
        {String(index + 1).padStart(2, "0")}
      </span>

      <article
        className={twMerge(
          "relative flex flex-col gap-3 border border-(--border-color) bg-(--root-white-color) p-6 transition-[translate,border-color] duration-300 group-hover:border-(--cta-button-background) md:p-8",
          COMMON_BORDER_RADIUS,
          side === "LEFT"
            ? "lg:col-start-1 group-hover:lg:-translate-x-1"
            : "lg:col-start-2 group-hover:lg:translate-x-1",
        )}>
        <h3 className="font-instrument-sans text-lg font-semibold leading-snug tracking-tight text-(--text-main-color) md:text-xl">
          {data.title}
        </h3>
        <p className="font-inter text-sm leading-6 text-(--text-secondary-color)">{data.description}</p>
      </article>
    </li>
  );
}

export default CaseStudyTimelineStepCard;
