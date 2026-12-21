const steps = [
  {
    label: "New lead",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
        <path d="M168,100a60,60,0,1,1-60-60A60,60,0,0,1,168,100Z" opacity="0.2" />
        <path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z" />
      </svg>
    ),
  },
  {
    label: "Appointment booked",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
        <path d="M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z" opacity="0.2" />
        <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z" />
      </svg>
    ),
  },
  {
    label: "Five-star review",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
        <path d="M229.06,108.79l-48.7,42,14.88,62.79a8.4,8.4,0,0,1-12.52,9.17L128,189.09,73.28,222.74a8.4,8.4,0,0,1-12.52-9.17l14.88-62.79-48.7-42A8.46,8.46,0,0,1,31.73,94L95.64,88.8l24.62-59.6a8.36,8.36,0,0,1,15.48,0l24.62,59.6L224.27,94A8.46,8.46,0,0,1,229.06,108.79Z" opacity="0.2" />
        <path d="M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" />
      </svg>
    ),
  },
  {
    label: "Payment tracked",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
        <path d="M192,168a40,40,0,0,1-40,40H128V128h24A40,40,0,0,1,192,168ZM112,48a40,40,0,0,0,0,80h16V48Z" opacity="0.2" />
        <path d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z" />
      </svg>
    ),
  },
];

export function GrowthWalkthrough() {
  return (
    <section id="see-it" aria-labelledby="see-it-title" className="bg-pearl py-20 md:py-28">
      <div className="frame">
        <div className="answer-panel see-panel mx-auto max-w-[1400px] rounded-[2rem] px-6 py-16 text-center text-white md:px-16 md:py-24">
          <span aria-hidden="true" className="see-stars" />
          <span aria-hidden="true" className="see-stars see-stars-2" />
          <span aria-hidden="true" className="answer-grid" />
          <div aria-hidden="true" className="answer-orbit hidden md:block">
            <span className="answer-ring-soft" />
            <span className="answer-core" />
            <span className="answer-ring" />
            <span className="answer-planet" />
          </div>
          <span aria-hidden="true" className="see-shoot" />
          <span aria-hidden="true" className="see-shoot see-shoot-2" />
          <h2
            id="see-it-title"
            data-sr="true"
            className="mx-auto max-w-[18ch] font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-none tracking-[-0.035em] [text-wrap:balance]"
          >
            <span className="answer-shine">See Growth OS in Action</span>
          </h2>
          <p data-sr="true" className="mx-auto mt-5 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/75">
            Watch how a contractor gets a lead, a booking, a five-star review and a tracked payment without lifting a finger.
          </p>
          <a
            data-sr="true"
            className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-orange px-6 text-[0.98rem] font-medium text-white transition-[background-color,transform] duration-300 ease-[var(--ease-out)] hover:bg-orange-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.97] motion-reduce:transition-none"
            href="/growthos#how-it-works"
          >
            Watch the walkthrough
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 256 256"
              aria-hidden="true"
              className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 motion-reduce:transition-none"
            >
              <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
            </svg>
          </a>
          <div aria-hidden="true" data-sr="true" className="see-flow mx-auto mt-14 max-w-[56rem]">
            <span className="see-flow-line hidden md:block" />
            <ol className="relative grid grid-cols-2 gap-4 md:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.label} className="see-step rounded-2xl px-4 py-5" style={{ ["--i" as string]: index }}>
                  <span className="see-step-icon mx-auto grid size-11 place-items-center rounded-xl">{step.icon}</span>
                  <span className="mt-3 block text-[0.92rem] font-medium leading-snug text-white">{step.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
