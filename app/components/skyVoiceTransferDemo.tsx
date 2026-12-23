"use client";
import SkyVoiceTransferContactRow from "@/app/components/skyVoiceTransferContactRow";
import { PrefersReducedMotion, SubscribeReducedMotion } from "@/app/utils/helpers/helper";
import {
  SkyVoiceTransferContactRowInterface,
  SkyVoiceTransferDemoInterface,
} from "@/app/utils/interface/common.interface";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LuArrowRightLeft } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

type ContactState = SkyVoiceTransferContactRowInterface["state"];

// A skipped contact is a check (no ring), so it resolves fast; a rung contact rings, then shows the outcome
const CHECK_MS = 700;
const RING_MS = 1900;
const AFTER_ATTEMPT_MS = 450;
const REPORT_HOLD_MS = 4200;

// Live transfer demo: the caller asks for a person, then Sky works down the priority list (skips anyone outside
// their hours, rings the rest in order, falls back on busy / no answer) until someone picks up; the transfer report
// lands last. Loops while on screen; reduced motion shows the finished transfer
function SkyVoiceTransferDemo({ data, className }: SkyVoiceTransferDemoInterface) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [states, setStates] = useState<ContactState[]>(() => data.contacts.map(() => "IDLE"));
  const [isReportShown, setIsReportShown] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  // Reduced motion: the finished transfer, still
  const isStill = useSyncExternalStore(SubscribeReducedMotion, PrefersReducedMotion, () => false);
  const shownStates = isStill ? data.contacts.map<ContactState>(() => "DONE") : states;
  const showReport = isStill || isReportShown;

  useEffect(() => {
    const card = cardRef.current;
    if (!card || isStill) return;
    const observer = new IntersectionObserver(([entry]) => setIsPlaying(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(card);
    return () => observer.disconnect();
  }, [isStill]);

  useEffect(() => {
    if (!isPlaying || isStill) return;
    let timer: ReturnType<typeof setTimeout>;
    let isCancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });
    const setContact = (index: number, state: ContactState) =>
      setStates((current) => current.map((value, i) => (i === index ? state : value)));

    const play = async () => {
      while (!isCancelled) {
        setStates(data.contacts.map(() => "IDLE"));
        setIsReportShown(false);
        await wait(1100);
        for (let index = 0; index < data.contacts.length && !isCancelled; index++) {
          if (data.contacts[index].attempt === "SKIPPED") {
            await wait(CHECK_MS);
          } else {
            setContact(index, "RINGING");
            await wait(RING_MS);
          }
          if (isCancelled) return;
          setContact(index, "DONE");
          await wait(AFTER_ATTEMPT_MS);
        }
        if (isCancelled) return;
        setIsReportShown(true);
        await wait(REPORT_HOLD_MS);
      }
    };
    play();

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [isPlaying, isStill, data.contacts]);

  return (
    <div
      ref={cardRef}
      className={twMerge("skyai-voice-console flex flex-col gap-5 rounded-[28px] p-4 sm:p-6", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-instrument-sans text-sm font-semibold text-(--text-main-color)">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-(--cta-button-background) text-(--root-white-color)">
            <LuArrowRightLeft />
          </span>
          {data.title}
        </span>
        <span className="font-inter text-xs font-medium text-(--skyai-voice-muted)">{data.priorityLabel}</span>
      </div>

      <div className="flex flex-col items-end gap-1">
        <span className="px-1 font-inter text-[11px] font-semibold tracking-wide text-(--skyai-voice-subtle) uppercase">
          {data.request.name}
        </span>
        <p className="max-w-[88%] rounded-2xl rounded-tr-md bg-(--root-white-color) px-4 py-2.5 font-instrument-sans text-sm text-(--text-main-color) ring-1 ring-(--skyai-lavender-border) sm:text-[15px]">
          {data.request.text}
        </p>
      </div>

      <ol className="flex flex-col gap-2.5">
        {data.contacts.map((contact, index) => (
          <SkyVoiceTransferContactRow
            key={contact.name}
            contact={contact}
            state={shownStates[index] ?? "IDLE"}
            ringingLabel={data.ringingLabel}
          />
        ))}
      </ol>

      {/* Reserves its space so the card doesn't jump when the report lands */}
      <div className="min-h-34 sm:min-h-26">
        {showReport ? (
          <div className="skyai-voice-enter rounded-2xl bg-(--skyai-lavender-bg) p-4 ring-1 ring-(--skyai-lavender-border)">
            <p className="font-instrument-sans text-sm font-semibold text-(--text-main-color)">{data.reportTitle}</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
              {data.report.map((item) => (
                <div key={item.label}>
                  <dt className="font-inter text-[11px] text-(--skyai-voice-muted)">{item.label}</dt>
                  <dd className="font-instrument-sans text-sm font-semibold text-(--text-main-color)">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default SkyVoiceTransferDemo;
