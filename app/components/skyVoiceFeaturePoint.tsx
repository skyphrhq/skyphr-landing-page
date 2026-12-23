import { SkyVoiceFeaturePointInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Icon + title + one line; the point lists in the transfer and transfer-hours sections
function SkyVoiceFeaturePoint({ data, className }: SkyVoiceFeaturePointInterface) {
  return (
    <div className={twMerge("flex gap-4", className)}>
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--root-white-color) text-lg text-(--cta-button-background) shadow-sm ring-1 ring-(--skyai-lavender-border)">
        {data.icon}
      </span>
      <div>
        <h3 className="font-instrument-sans text-base font-semibold text-(--text-main-color) md:text-lg">
          {data.title}
        </h3>
        <p className="mt-1 font-instrument-sans text-sm leading-6 text-(--skyai-voice-muted) md:text-base md:leading-7">
          {data.description}
        </p>
      </div>
    </div>
  );
}

export default SkyVoiceFeaturePoint;
