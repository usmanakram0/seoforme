"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  ArrowCounterClockwise,
  PauseIcon,
  PlayIcon,
  SpeakerHigh,
  SpeakerSlash,
} from "@/components/icons";

const controlClass =
  "grid size-11 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-[background-color,transform] duration-200 ease-[var(--ease-out)] hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 motion-reduce:transition-none";

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function HomeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(14.5);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    video.preload = window.matchMedia("(max-width: 767px)").matches ? "none" : "metadata";
    if (reduce) {
      userPaused.current = true;
      return;
    }

    const load = () => {
      video.preload = "auto";
    };
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        if (document.readyState === "complete") load();
        else window.addEventListener("load", load, { once: true });
      },
      { rootMargin: "900px 0px" },
    );
    loader.observe(video);

    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    player.observe(video);

    return () => {
      player.disconnect();
      loader.disconnect();
      window.removeEventListener("load", load);
    };
  }, []);

  const seek = (next: number) => {
    const video = videoRef.current;
    if (!video) return;
    const clamped = Math.min(Math.max(next, 0), Math.max(duration - 0.05, 0));
    video.currentTime = clamped;
    setTime(clamped);
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <section id="video" aria-label="AI SEO For Me video" className="relative bg-[#07051f] pb-16 pt-4 md:pb-24 md:pt-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-72 bg-[linear-gradient(180deg,#b8281c_0%,rgba(184,40,28,0.94)_10%,rgba(184,40,28,0.78)_26%,rgba(184,40,28,0.52)_46%,rgba(184,40,28,0.24)_68%,rgba(184,40,28,0.07)_86%,rgba(184,40,28,0)_100%)]"
      />
      <div className="frame">
        <div className="relative mx-auto max-w-[1100px]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 rounded-[3rem] bg-[radial-gradient(60%_70%_at_30%_30%,rgba(43,76,255,0.28),transparent),radial-gradient(55%_60%_at_80%_90%,rgba(255,125,0,0.22),transparent)] md:blur-2xl"
          />
          <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-black shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/15 md:rounded-[2rem]">
            <video
              ref={videoRef}
              className="size-full object-cover"
              muted
              loop
              playsInline
              preload="none"
              poster="/videos/overview-poster.webp"
              aria-label="A contractor gets a new lead on the AI SEO For Me app, has the appointment booked automatically, collects a five-star review and sees payment tracked in Growth OS."
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(event) => {
                const next = Math.round(event.currentTarget.currentTime * 10) / 10;
                setTime((current) => (current === next ? current : next));
              }}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 14.5)}
              onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
            >
              <source src="/videos/ai-seo-for-me-overview.mp4" type="video/mp4" />
            </video>

            <div className="absolute right-3 top-3 flex gap-2 md:right-4 md:top-4">
              <button type="button" aria-label="Back 5 seconds" className={controlClass} onClick={() => seek(time - 5)}>
                <ArrowCounterClockwise />
              </button>
              <button
                type="button"
                aria-label={playing ? "Pause video" : "Play video"}
                className={controlClass}
                onClick={() => {
                  const video = videoRef.current;
                  if (!video) return;
                  if (video.paused) {
                    userPaused.current = false;
                    video.play().catch(() => {});
                  } else {
                    userPaused.current = true;
                    video.pause();
                  }
                }}
              >
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              <button type="button" aria-label="Forward 5 seconds" className={controlClass} onClick={() => seek(time + 5)}>
                <ArrowClockwise />
              </button>
              <button
                type="button"
                aria-label={muted ? "Turn sound on" : "Turn sound off"}
                className={controlClass}
                onClick={() => {
                  const video = videoRef.current;
                  if (video) video.muted = !video.muted;
                }}
              >
                {muted ? <SpeakerSlash /> : <SpeakerHigh />}
              </button>
            </div>

            <div
              aria-hidden="true"
              className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[0.75rem] font-medium tabular-nums text-white backdrop-blur-md md:left-4 md:top-4"
            >
              {formatTime(time)} / {formatTime(duration)}
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3 pb-2.5 pt-6 md:px-4">
              <input
                type="range"
                min={0}
                max={duration}
                step={0.1}
                value={time}
                aria-label="Video progress"
                aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
                onChange={(event) => seek(Number(event.target.value))}
                style={{
                  background: `linear-gradient(90deg, var(--color-orange) ${progress}%, rgba(255,255,255,0.28) ${progress}%)`,
                }}
                className="block h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_3px_rgba(255,125,0,0.55)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
