import { CaseStudyScreenPreviewInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

// The phone of one app screen: the screenshot in a phone bezel, or an empty phone frame of the same shape until it's
// added to the data. The parent sizes it through `className` (width on mobile rows, height in the sticky desktop panel)
function CaseStudyScreenPreview({ data, index, className }: CaseStudyScreenPreviewInterface) {
  if (data.image) {
    return (
      <Image
        src={data.image.imagePath}
        alt={data.image.alt}
        title={data.image.alt}
        width={data.image.width}
        height={data.image.height}
        loading={data.image.loading || "lazy"}
        sizes="(min-width: 1280px) 320px, 256px"
        // Screenshots are flat captures, so the same bezel as the empty frame turns them into a phone
        className={twMerge(
          "rounded-[2.5rem] border-8 border-(--text-main-color) bg-(--root-white-color) object-cover shadow-xl",
          className,
          data.image.className,
        )}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={twMerge(
        "relative flex aspect-9/19 flex-col items-center justify-center gap-2 rounded-[2.5rem] border-8 border-(--text-main-color) bg-(--root-white-color) p-6 text-center",
        className,
      )}>
      <span className="absolute top-3 h-5 w-20 rounded-full bg-(--text-main-color)" />
      <span className="font-instrument-sans text-5xl font-bold text-(--border-color)">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="font-inter text-sm text-(--text-secondary-color)">{data.title}</span>
    </div>
  );
}

export default CaseStudyScreenPreview;
