import type { CSSProperties } from "react";
import { platforms } from "@/lib/platforms";

function PlatformRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <>
      {platforms.map((platform) => (
        <li
          key={`${hidden ? "dup-" : ""}${platform.name}`}
          aria-hidden={hidden || undefined}
          className="group flex shrink-0 items-center gap-3 px-6 text-white/60 transition-colors duration-300 hover:text-[var(--brand)] md:px-9"
          style={{ "--brand": platform.brand } as CSSProperties}
        >
          <svg viewBox="0 0 24 24" className="size-7 fill-current md:size-8" aria-hidden="true">
            <path d={platform.path} />
          </svg>
          <span className="whitespace-nowrap font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-white/75 transition-colors duration-300 group-hover:text-white md:text-[1.3rem]">
            {platform.name}
          </span>
        </li>
      ))}
    </>
  );
}

export function PlatformMarquee() {
  return (
    <section aria-labelledby="platforms-title" className="relative bg-[#07051f] py-12 md:py-16">
      <div className="frame">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-2 text-center">
          <h2
            id="platforms-title"
            className="max-w-[40rem] text-[1.05rem] leading-relaxed text-white/70 md:text-[1.15rem]"
          >
            We get your business found and recommended on the platforms your customers already trust.
          </h2>
        </div>
      </div>
      <div className="marquee mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="marquee-track flex w-max items-center motion-reduce:animate-none" style={{ animationDuration: "45s" }}>
          <PlatformRow />
          <PlatformRow hidden />
        </ul>
      </div>
    </section>
  );
}
