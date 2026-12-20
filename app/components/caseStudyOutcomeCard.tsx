import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyOutcomeCardInterface } from "@/app/utils/interface/common.interface";
import { LuCheck } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Outcome card: check badge + faint index, and a brand bar that draws in along the bottom on hover
function CaseStudyOutcomeCard({ data, index, className }: CaseStudyOutcomeCardInterface) {
  return (
    <article
      className={twMerge(
        "group relative h-full flex flex-col gap-4 overflow-hidden border border-(--border-color) bg-(--root-white-color) p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-(--cta-button-background) md:p-8",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-full bg-(--cta-button-background)/10 text-lg text-(--cta-button-background) transition-colors duration-300 group-hover:bg-(--cta-button-background) group-hover:text-(--root-white-color)">
          <LuCheck />
        </span>
        <span
          aria-hidden="true"
          className="font-instrument-sans text-5xl font-bold leading-none tracking-tight text-(--cta-button-background)/15 transition-colors duration-300 group-hover:text-(--cta-button-background)/30 md:text-6xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="pt-2 font-instrument-sans text-lg font-semibold leading-snug tracking-tight text-(--text-main-color) md:text-xl">
        {data.title}
      </h3>
      <p className="font-inter text-sm leading-6 text-(--text-secondary-color) md:text-base md:leading-7">{data.description}</p>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-(--cta-button-background) to-(--bg-blue-shade) transition-transform duration-500 group-hover:scale-x-100"
      />
    </article>
  );
}

export default CaseStudyOutcomeCard;
