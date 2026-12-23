import { SkyVoiceFlowStepItemInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One step of the 90-second call (desktop list next to the sticky stage). The active step is fully opaque with a
// brand time badge; the others dim. Clicking a step jumps the stage to it
function SkyVoiceFlowStepItem({ step, index, isActive, onSelect, className }: SkyVoiceFlowStepItemInterface) {
  return (
    <button
      type="button"
      data-flow-step={index}
      aria-current={isActive ? "step" : undefined}
      onClick={onSelect}
      className={twMerge(
        "group relative flex w-full cursor-pointer gap-5 py-8 text-start transition-opacity duration-300 ease-out",
        isActive ? "opacity-100" : "opacity-40 hover:opacity-70",
        className,
      )}>
      <span
        className={twMerge(
          "relative z-1 mt-0.5 grid h-8 min-w-14 shrink-0 place-items-center rounded-full px-2.5 font-inter text-xs font-semibold tabular-nums transition-colors duration-300",
          isActive
            ? "bg-(--cta-button-background) text-(--root-white-color)"
            : "bg-(--root-white-color) text-(--text-main-color) ring-1 ring-(--skyai-lavender-border)",
        )}>
        {step.time}
      </span>
      <span className="flex flex-col gap-2">
        <span className="font-instrument-sans text-xl font-semibold tracking-tight text-(--text-main-color) xl:text-2xl">
          {step.title}
        </span>
        <span className="max-w-110 font-instrument-sans text-base leading-7 text-(--skyai-voice-muted)">
          {step.description}
        </span>
      </span>
    </button>
  );
}

export default SkyVoiceFlowStepItem;
