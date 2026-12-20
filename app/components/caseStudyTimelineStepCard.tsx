import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyTimelineStepCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One timeline step: the numbered node sits on the section's line (left rail on mobile, centre line from lg),
// the card sits beside it, alternating sides on desktop. The section fills the node, and turns the card's border
// blue, as the line's progress reaches it (so the border has no CSS transition or hover colour to fight the tween)
function CaseStudyTimelineStepCard({ data, index, side, className }: CaseStudyTimelineStepCardInterface) {
  return (
    <li className={twMerge("group relative grid grid-cols-1 pl-14 lg:grid-cols-2 lg:gap-x-20 lg:pl-0", className)}>
      {/* Sits on the section's line above its progress, so the line seems to pause here while the section fills this
          circle top to bottom with the scroll (white with a grey border until then) */}
      <span
        aria-hidden="true"
        className="case-study-timeline-number absolute top-5 left-5 z-10 flex size-10 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-2 border-(--border-color) bg-(--root-white-color) font-instrument-sans text-sm font-bold md:top-7 lg:left-1/2">
        <span className="case-study-timeline-fill absolute inset-x-0 top-0 h-0 bg-(--cta-button-background)" />
        <span className="case-study-timeline-number-text relative text-(--text-main-color)">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>

      <article
        className={twMerge(
          "case-study-timeline-card relative flex flex-col gap-3 border border-(--border-color) bg-(--root-white-color) p-6 transition-[translate] duration-300 md:p-8",
          COMMON_BORDER_RADIUS,
          side === "LEFT"
            ? "lg:col-start-1 group-hover:lg:-translate-x-1"
            : "lg:col-start-2 group-hover:lg:translate-x-1",
        )}>
        <h3 className="font-instrument-sans text-lg font-semibold leading-snug tracking-tight text-(--text-main-color) md:text-xl">
          {data.title}
        </h3>
        <p className="font-inter text-sm leading-6 text-(--text-secondary-color) md:text-base md:leading-7">{data.description}</p>
      </article>
    </li>
  );
}

export default CaseStudyTimelineStepCard;
