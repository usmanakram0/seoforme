"use client";

import { useEffect, useRef, useState } from "react";
import { growthScreens } from "@/lib/growth-screens";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      {dir === "left" ? (
        <path d="M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z" />
      ) : (
        <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
      )}
    </svg>
  );
}

const buttonClass =
  "grid size-12 place-items-center rounded-full border-[1.5px] border-white/70 bg-white/[0.06] text-white outline-none transition-[background-color,border-color,color,transform,opacity] duration-200 ease-[var(--ease-out)] focus-visible:ring-2 focus-visible:ring-orange focus-visible:duration-0 active:scale-[0.94] disabled:pointer-events-none disabled:opacity-25 md:size-14 [@media(hover:hover)_and_(pointer:fine)]:hover:border-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#020922]";

export function GrowthGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft < max - 4);
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return () => {
        track.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(track);

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-screen]");
    if (!track || !card) return;
    const gap = window.matchMedia("(min-width: 768px)").matches ? 20 : 16;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div className="pb-20 pt-6 md:pb-28 md:pt-10">
      <div className="frame">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 flex items-center justify-end gap-3">
            <button
              type="button"
              aria-controls="gos-gallery-track"
              aria-label="Previous screens"
              className={buttonClass}
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              aria-controls="gos-gallery-track"
              aria-label="Next screens"
              className={buttonClass}
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <Arrow dir="right" />
            </button>
          </div>
          <div
            ref={trackRef}
            id="gos-gallery-track"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="GrowthOS screens"
            className="@container snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[1.25rem] outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-orange md:rounded-[1.5rem] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max gap-4 py-2 md:gap-5">
              {growthScreens.map((screen, index) => (
                <div
                  key={screen.src}
                  data-screen=""
                  className={`w-[calc((100cqw_-_1rem)/1.5)] shrink-0 snap-start transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:duration-300 md:w-[calc((100cqw_-_2*1.25rem)/2.5)] lg:w-[calc((100cqw_-_3*1.25rem)/3.5)] ${
                    shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: shown ? `${index * 70}ms` : "0ms" }}
                >
                  <figure
                    aria-label={`${index + 1} of ${growthScreens.length}`}
                    className="m-0 overflow-hidden rounded-[1.25rem] transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:rounded-[1.5rem] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.65)]"
                  >
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={1122}
                      height={1402}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
