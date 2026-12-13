"use client";
import { SkyVoiceDemoVideoInterface } from "@/app/utils/interface/common.interface";
import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// The /ai-voice-agent product video: muted, looping, fills its parent (object-cover). It plays only while on screen,
// and the corner button lets people stop it (a looping video needs a pause control, WCAG 2.2.2).
function SkyVoiceDemoVideo({ data, pauseLabel, playLabel, className }: SkyVoiceDemoVideoInterface) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);

  // Safari ignores the `muted` prop React renders and blocks autoplay, so set it on the element itself (as HeroVideo
  // does). Then play only while the video is on screen, unless the visitor paused it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isPausedRef.current) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [data.src]);

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;
    const nextPaused = !isPausedRef.current;
    isPausedRef.current = nextPaused;
    setIsPaused(nextPaused);
    if (nextPaused) video.pause();
    else video.play().catch(() => {});
  }

  const toggleLabel = isPaused ? playLabel : pauseLabel;

  return (
    <div className={twMerge("absolute inset-0", className)}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload={data.preload ?? "metadata"}
        poster={data.poster?.src}
        width={data.width}
        height={data.height}
        aria-label={data.alt}
        className={twMerge("size-full object-cover select-none", data.className)}>
        <source src={data.src} type={data.type ?? "video/mp4"} />
      </video>
      <button
        type="button"
        // The demo video section counter-scales this while the player is shrunk, so it stays a normal size
        data-sky-demo-video-control=""
        onClick={handleTogglePlay}
        aria-label={toggleLabel}
        title={toggleLabel}
        className="absolute right-4 bottom-4 flex size-11 origin-bottom-right cursor-pointer items-center justify-center rounded-full border border-(--root-white-color)/30 bg-(--root-black-color)/55 text-lg text-(--root-white-color) transition-colors duration-200 hover:bg-(--root-black-color)/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--root-white-color) xlg:right-8 xlg:bottom-8">
        {isPaused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
      </button>
    </div>
  );
}

export default SkyVoiceDemoVideo;
