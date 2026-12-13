import { SkyVoiceSpotlightBookedTicketInterface } from "@/app/utils/interface/common.interface";
import { LuCalendarCheck } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// The payoff of the call: a "Consultation booked" ticket with what Sky saved
function SkyVoiceSpotlightBookedTicket({ data, className }: SkyVoiceSpotlightBookedTicketInterface) {
  return (
    <li
      data-spotlight-step
      data-speaker="none"
      className={twMerge(
        "flex items-start gap-3 rounded-2xl border border-(--skyai-voice-success-border) bg-(--skyai-voice-success-bg) p-3.5 shadow-xl shadow-(color:--skyai-voice-green)/20",
        className,
      )}>
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--skyai-voice-green) text-xl text-(--root-white-color)">
        <LuCalendarCheck />
      </span>
      <div className="min-w-0">
        <p className="font-instrument-sans text-base font-bold leading-tight text-(--text-main-color)">{data.title}</p>
        <p className="pt-0.5 font-inter text-sm text-(--skyai-voice-success-text)">{data.detail}</p>
        <ul className="flex flex-wrap gap-1.5 pt-2">
          {data.items.map((item) => (
            <li
              key={item.label}
              className="inline-flex items-center gap-1 rounded-full bg-(--root-white-color) px-2.5 py-0.5 font-inter text-xs font-medium text-(--skyai-voice-success-text)">
              <span aria-hidden="true" className="text-(--skyai-voice-green)">
                {item.icon}
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default SkyVoiceSpotlightBookedTicket;
