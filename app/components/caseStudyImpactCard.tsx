import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyImpactCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Bento card. Featured: the large brand-blue card with rings and an oversized index; others: white with a brand index
function CaseStudyImpactCard({ data, index, isFeatured = false, className }: CaseStudyImpactCardInterface) {
  const number = String(index + 1).padStart(2, "0");

  if (isFeatured) {
    return (
      <article
        className={twMerge(
          "relative h-full min-h-72 flex flex-col justify-end gap-4 overflow-hidden bg-linear-to-br from-(--cta-button-background) to-(--bg-blue-shade) p-6 md:p-10",
          COMMON_BORDER_RADIUS,
          className,
        )}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full border border-(--root-white-color)/20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 size-44 rounded-full border border-(--root-white-color)/20"
        />
        <span
          aria-hidden="true"
          className="absolute top-6 left-6 font-instrument-sans text-7xl font-bold leading-none tracking-tight text-(--root-white-color)/25 md:top-10 md:left-10 md:text-9xl">
          {number}
        </span>
        <h3 className="relative font-instrument-sans text-2xl font-bold leading-tight tracking-tight text-(--root-white-color) md:text-3xl xl:text-4xl">
          {data.title}
        </h3>
        <p className="relative max-w-lg font-inter text-sm leading-6 text-(--text-white-color) md:text-base md:leading-7">
          {data.description}
        </p>
      </article>
    );
  }

  return (
    <article
      className={twMerge(
        "group h-full flex flex-col gap-3 border border-(--border-color) bg-(--root-white-color) p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-(--cta-button-background) md:p-8",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <span
        aria-hidden="true"
        className="flex w-fit items-center gap-2 font-inter text-xs font-semibold tracking-widest text-(--cta-button-background)">
        <span className="h-px w-6 bg-(--cta-button-background) transition-[width] duration-300 group-hover:w-10" />
        {number}
      </span>
      <h3 className="pt-1 font-instrument-sans text-lg font-semibold leading-snug tracking-tight text-(--text-main-color) md:text-xl">
        {data.title}
      </h3>
      <p className="font-inter text-sm leading-6 text-(--text-secondary-color) md:text-base md:leading-7">{data.description}</p>
    </article>
  );
}

export default CaseStudyImpactCard;
