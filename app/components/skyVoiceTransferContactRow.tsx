import { SkyVoiceTransferContactRowInterface } from "@/app/utils/interface/common.interface";
import { LuClock, LuPhoneCall, LuPhoneOff, LuPhoneIncoming } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Outcome pill per attempt, once Sky has tried this contact
const ATTEMPT_STYLE = {
  SKIPPED: { icon: LuClock, className: "bg-(--skyai-lavender-soft) text-(--skyai-voice-muted)" },
  BUSY: { icon: LuPhoneOff, className: "bg-(--skyai-voice-red)/10 text-(--skyai-voice-red)" },
  NO_ANSWER: { icon: LuPhoneOff, className: "bg-(--skyai-voice-red)/10 text-(--skyai-voice-red)" },
  CONNECTED: { icon: LuPhoneCall, className: "bg-(--skyai-voice-success-bg) text-(--skyai-voice-success-text)" },
};

// One transfer contact in the demo: priority, name, role (and hours), then what happened when Sky tried them.
// RINGING shows a pulsing brand pill; the row of the contact who picked up turns green
function SkyVoiceTransferContactRow({ contact, state, ringingLabel }: SkyVoiceTransferContactRowInterface) {
  const style = ATTEMPT_STYLE[contact.attempt];
  const Icon = style.icon;
  const isConnected = state === "DONE" && contact.attempt === "CONNECTED";
  const isSkipped = state === "DONE" && contact.attempt === "SKIPPED";

  return (
    <li
      className={twMerge(
        "flex items-center gap-3 rounded-2xl px-3.5 py-3 ring-1 transition-[background-color,box-shadow,opacity] duration-300 ease-out sm:gap-4 sm:px-4",
        isConnected
          ? "bg-(--skyai-voice-success-bg) ring-(--skyai-voice-success-border)"
          : state === "RINGING"
            ? "bg-(--root-white-color) shadow-sm ring-(--cta-button-background)/40"
            : "bg-(--root-white-color) ring-(--skyai-lavender-border)",
        isSkipped && "opacity-60",
      )}>
      <span
        className={twMerge(
          "grid size-8 shrink-0 place-items-center rounded-full font-inter text-xs font-bold tabular-nums transition-colors duration-300",
          state === "RINGING" || isConnected
            ? "bg-(--cta-button-background) text-(--root-white-color)"
            : "bg-(--skyai-lavender-soft) text-(--text-main-color)",
        )}>
        {contact.priority}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-instrument-sans text-sm font-semibold text-(--text-main-color) sm:text-base">
          {contact.name}
        </span>
        <span className="block truncate font-inter text-xs text-(--skyai-voice-muted)">
          {contact.role}
          {contact.hours ? ` · ${contact.hours}` : ""}
        </span>
      </span>
      {state === "RINGING" ? (
        <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full bg-(--cta-button-background) px-2.5 py-1 font-inter text-xs font-semibold text-(--root-white-color)">
          <span aria-hidden="true" className="skyai-voice-transfer-ping absolute inset-0 rounded-full" />
          <LuPhoneIncoming aria-hidden="true" className="relative" />
          <span className="relative">{ringingLabel}</span>
        </span>
      ) : null}
      {state === "DONE" ? (
        <span
          className={twMerge(
            "skyai-voice-enter inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-inter text-xs font-semibold",
            style.className,
          )}>
          <Icon aria-hidden="true" />
          {contact.attemptLabel}
        </span>
      ) : null}
    </li>
  );
}

export default SkyVoiceTransferContactRow;
