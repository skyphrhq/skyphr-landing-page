import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyStackCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function CaseStudyStackCard({ data, className }: CaseStudyStackCardInterface) {
  return (
    <div
      className={twMerge(
        "border border-(--border-color) bg-(--root-white-color) p-6 md:p-8",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <h3 className="font-instrument-sans text-lg font-semibold tracking-tight text-(--text-main-color)">
        {data.title}
      </h3>
      <ul className="flex flex-wrap gap-2 pt-4">
        {data.items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-(--border-color) bg-(--about-us-card-bg) px-3.5 py-1.5 font-inter text-xs font-medium text-(--text-main-color)">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CaseStudyStackCard;
