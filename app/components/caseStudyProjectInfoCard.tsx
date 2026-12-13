import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyProjectInfoCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function CaseStudyProjectInfoCard({ data, className }: CaseStudyProjectInfoCardInterface) {
  return (
    <aside className={twMerge("w-full bg-(--about-us-card-bg) p-6 md:p-7", COMMON_BORDER_RADIUS, className)}>
      <h2 className="font-instrument-sans text-lg font-semibold tracking-tight text-(--text-main-color)">
        {data.title}
      </h2>
      <dl className="flex flex-col gap-3 pt-5">
        {data.items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 rounded-lg bg-(--root-white-color) px-4 py-3 md:rounded-xl">
            <dt className="font-inter text-xs font-medium uppercase tracking-wider text-(--text-secondary-color)">
              {item.label}
            </dt>
            <dd className="font-inter text-sm font-semibold leading-6 text-(--text-main-color)">{item.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export default CaseStudyProjectInfoCard;
