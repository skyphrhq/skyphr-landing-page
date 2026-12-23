import { SkyVoiceFlowProgressTabInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Call flow (below lg): one segment of the step bar. Past steps are full, the active one fills
// over the auto-advance time, future ones are empty.
function SkyVoiceFlowProgressTab({
  time,
  state,
  duration,
  isRunning,
  onSelect,
  className,
}: SkyVoiceFlowProgressTabInterface) {
  const isActive = state === "active";

  return (
    <button
      type="button"
      aria-current={isActive ? "step" : undefined}
      onClick={onSelect}
      className={twMerge(
        "group flex min-h-11 cursor-pointer flex-col justify-center gap-2 text-left transition-transform duration-150 active:scale-[0.97]",
        className,
      )}>
      <span
        className={twMerge(
          "font-inter text-xs font-semibold tabular-nums transition-colors duration-200",
          state === "upcoming" ? "text-(--skyai-voice-subtle)" : "text-(--text-main-color)",
          isActive && "text-(--cta-button-background)",
        )}>
        {time}
      </span>
      <span aria-hidden="true" className="relative h-0.75 overflow-hidden rounded-full bg-(--skyai-lavender-border)">
        <span
          className={twMerge(
            "absolute inset-0 origin-left rounded-full bg-(--cta-button-background)",
            state === "done" && "scale-x-100",
            state === "upcoming" && "scale-x-0",
            isActive && "skyai-voice-flow-progress",
          )}
          style={
            isActive
              ? { animationDuration: `${duration}ms`, animationPlayState: isRunning ? "running" : "paused" }
              : undefined
          }
        />
      </span>
    </button>
  );
}

export default SkyVoiceFlowProgressTab;
