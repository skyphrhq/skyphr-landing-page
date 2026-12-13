import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyKeyResultCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function CaseStudyKeyResultCard({ data, className }: CaseStudyKeyResultCardInterface) {
  return (
    <article
      className={twMerge(
        "h-full min-h-44 lg:min-h-52 flex flex-col justify-end gap-2 bg-(--root-black-color) p-6 md:p-8",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <p className="font-instrument-sans text-5xl font-bold tracking-tight text-(--root-white-color) md:text-6xl">
        {data.value}
      </p>
      <p className="font-instrument-sans text-base font-semibold leading-snug text-(--text-white-color)">
        {data.label}
      </p>
    </article>
  );
}

export default CaseStudyKeyResultCard;
