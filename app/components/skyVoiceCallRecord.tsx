"use client";
import SkyVoiceOutcomeChip from "@/app/components/skyVoiceOutcomeChip";
import { PrefersReducedMotion, SubscribeReducedMotion } from "@/app/utils/helpers/helper";
import { SkyVoiceCallRecordInterface } from "@/app/utils/interface/common.interface";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LuCheck, LuSparkles } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// How long the summary shows as "being written" after the record scrolls into view
const SUMMARY_PENDING_MS = 1600;

// A saved call as the team sees it: caller and outcome on top, the summary (pending → ready, once, when it scrolls
// into view), the extracted lead fields, the timestamped transcript, and the five outcomes every call is tagged with
function SkyVoiceCallRecord({ data, outcomesTitle, outcomes, className }: SkyVoiceCallRecordInterface) {
  const recordRef = useRef<HTMLDivElement>(null);
  const [isSummaryWritten, setIsSummaryWritten] = useState(false);
  // Reduced motion: the summary is simply ready
  const isStill = useSyncExternalStore(SubscribeReducedMotion, PrefersReducedMotion, () => false);
  const isReady = isStill || isSummaryWritten;
  const outcome = outcomes?.find((item) => item.id === data.outcome.id);

  useEffect(() => {
    const record = recordRef.current;
    if (!record || isStill) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => setIsSummaryWritten(true), SUMMARY_PENDING_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(record);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [isStill]);

  return (
    <div ref={recordRef} className={twMerge("skyai-voice-console overflow-hidden rounded-[28px]", className)}>
      <div className="flex flex-wrap items-center gap-3 border-b px-5 py-4 skyai-voice-line-border sm:px-7">
        <span
          aria-hidden="true"
          className="skyai-voice-avatar-caller grid size-10 place-items-center rounded-full font-instrument-sans text-sm font-semibold">
          {data.caller.name.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-instrument-sans text-base font-semibold text-(--text-main-color)">{data.caller.name}</p>
          <p className="truncate font-inter text-xs text-(--skyai-voice-muted)">
            {data.caller.detail} · {data.meta}
          </p>
        </div>
        {outcome ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--skyai-voice-success-bg) px-3 py-1 font-inter text-xs font-semibold text-(--skyai-voice-success-text) ring-1 ring-(--skyai-voice-success-border)">
            {data.outcome.label}: {outcome.label}
          </span>
        ) : null}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6 p-5 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-instrument-sans text-sm font-semibold text-(--text-main-color)">
                <LuSparkles aria-hidden="true" className="text-(--cta-button-background)" />
                {data.summary.label}
              </p>
              <span
                aria-live="polite"
                className={twMerge(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-inter text-[11px] font-semibold transition-colors duration-300",
                  isReady
                    ? "bg-(--skyai-voice-success-bg) text-(--skyai-voice-success-text)"
                    : "bg-(--skyai-lavender-soft) text-(--skyai-voice-muted)",
                )}>
                {isReady ? (
                  <LuCheck aria-hidden="true" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="skyai-voice-blink size-1.5 rounded-full bg-(--skyai-voice-subtle)"
                  />
                )}
                {isReady ? data.summary.readyLabel : data.summary.pendingLabel}
              </span>
            </div>
            <div className="mt-3 min-h-20 rounded-2xl bg-(--skyai-lavender-bg) p-4 ring-1 ring-(--skyai-lavender-border)">
              {isReady ? (
                <p className="skyai-voice-enter font-instrument-sans text-[15px] leading-6 text-(--skyai-voice-body)">
                  {data.summary.text}
                </p>
              ) : (
                <span aria-hidden="true" className="flex flex-col gap-2 pt-1">
                  <span className="skyai-voice-blink h-2 w-11/12 rounded-full bg-(--skyai-lavender-soft)" />
                  <span className="skyai-voice-blink h-2 w-3/4 rounded-full bg-(--skyai-lavender-soft)" />
                </span>
              )}
            </div>
          </div>

          <div>
            <p className="font-instrument-sans text-sm font-semibold text-(--text-main-color)">{data.leadTitle}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2.5">
              {data.lead.map((field) => (
                <div
                  key={field.label}
                  className="rounded-xl bg-(--root-white-color) px-3.5 py-2.5 ring-1 ring-(--skyai-lavender-border)">
                  <dt className="font-inter text-[11px] text-(--skyai-voice-muted)">{field.label}</dt>
                  <dd className="truncate font-instrument-sans text-sm font-semibold text-(--text-main-color)">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="border-t p-5 skyai-voice-line-border sm:p-7 lg:border-t-0 lg:border-l">
          <p className="font-instrument-sans text-sm font-semibold text-(--text-main-color)">{data.transcriptTitle}</p>
          <ol className="mt-3 flex flex-col gap-4">
            {data.transcript.map((line) => (
              <li key={line.time} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                <span className="pt-0.5 font-inter text-xs text-(--skyai-voice-subtle) tabular-nums">{line.time}</span>
                <span>
                  <span
                    className={twMerge(
                      "font-inter text-[11px] font-semibold tracking-wide uppercase",
                      line.speaker === "sky" ? "text-(--cta-button-background)" : "text-(--skyai-voice-subtle)",
                    )}>
                    {line.name}
                  </span>
                  <span className="mt-0.5 block font-instrument-sans text-[15px] leading-6 text-(--skyai-voice-body)">
                    {line.text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {outcomes?.length ? (
        <div className="border-t bg-(--skyai-lavender-bg) p-5 skyai-voice-line-border sm:p-7">
          {outcomesTitle ? (
            <p className="font-instrument-sans text-sm font-semibold text-(--text-main-color)">{outcomesTitle}</p>
          ) : null}
          <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {outcomes.map((item) => (
              <SkyVoiceOutcomeChip key={item.id} outcome={item} isActive={item.id === data.outcome.id} />
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export default SkyVoiceCallRecord;
