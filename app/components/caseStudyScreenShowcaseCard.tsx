import CaseStudyScreenPreview from "@/app/components/caseStudyScreenPreview";
import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CaseStudyScreenShowcaseCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One app screen's copy. From lg it's a tall block in the left column that scrolls past the section's sticky phone
// (dimmed until it reaches the middle of the screen); below lg it carries its own phone under the copy
function CaseStudyScreenShowcaseCard({ data, index, isActive = false, className }: CaseStudyScreenShowcaseCardInterface) {
  return (
    <li className={twMerge("lg:flex lg:min-h-[75svh] lg:items-center", className)}>
      {/* The reveal tween sets inline opacity on this wrapper, so the active/dim opacity lives on the inner div */}
      <div className="case-study-screen-copy w-full">
        <div
          className={twMerge(
            "flex flex-col gap-4 lg:max-w-xl lg:transition-opacity lg:duration-500 motion-reduce:transition-none",
            isActive ? "lg:opacity-100" : "lg:opacity-30",
          )}>
          <div className="flex items-center gap-3 font-inter text-sm font-semibold tracking-wider text-(--cta-button-background) uppercase">
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-(--cta-button-background)" />
            <h3>{data.title}</h3>
          </div>
          <p className="font-instrument-sans text-2xl font-bold leading-tight tracking-tight text-(--text-main-color) md:text-3xl xl:text-4xl">
            {data.headline}
          </p>
          <p className="font-inter text-base leading-7 text-pretty text-(--text-secondary-color) md:text-lg md:leading-8">
            {data.description}
          </p>
        </div>
      </div>

      {/* Mobile / tablet only: from lg the section's sticky panel shows the phone */}
      <div
        className={twMerge(
          "case-study-screen-preview mt-8 flex items-center justify-center bg-(--about-us-card-bg) px-6 py-10 md:py-14 lg:hidden",
          COMMON_BORDER_RADIUS,
        )}>
        <CaseStudyScreenPreview data={data} index={index} className="h-auto w-full max-w-64" />
      </div>
    </li>
  );
}

export default CaseStudyScreenShowcaseCard;
