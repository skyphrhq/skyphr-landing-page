import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyInfoCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function CaseStudyInfoCard({ data, className }: CaseStudyInfoCardInterface) {
  return (
    <article
      className={twMerge(
        "h-full flex flex-col gap-3 border p-6 md:p-8",
        COMMON_BORDER_RADIUS,
        data.isHighlighted
          ? "border-(--cta-button-background) bg-(--cta-button-background)"
          : "border-(--border-color) bg-(--root-white-color)",
        className,
      )}>
      <h3
        className={twMerge(
          "font-instrument-sans text-lg font-semibold leading-snug tracking-tight",
          data.isHighlighted ? "text-(--root-white-color)" : "text-(--text-main-color)",
        )}>
        {data.title}
      </h3>
      <p
        className={twMerge(
          "font-inter text-sm leading-6 md:text-base md:leading-7",
          data.isHighlighted ? "text-(--text-white-color)" : "text-(--text-secondary-color)",
        )}>
        {data.description}
      </p>
    </article>
  );
}

export default CaseStudyInfoCard;
