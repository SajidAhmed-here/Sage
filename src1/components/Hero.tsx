export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-deep text-cream"
      aria-labelledby="hero-heading"
    >
      {/* Background: warm brass glow + a cooler pop-accent glow for depth */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 15%, #C6913E 0%, transparent 38%),
            radial-gradient(circle at 92% 8%, #6E56CF 0%, transparent 34%),
            radial-gradient(circle at 80% 85%, #5C8570 0%, transparent 40%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-10 items-center">
          {/* Copy */}
          <div className="max-w-2xl">
            <p className="text-brass text-xs font-medium tracking-[0.24em] uppercase mb-4">
              For college leavers across the UK
            </p>
            <h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.15] tracking-tight"
            >
              Not sure what comes next?
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#C6D8CC] max-w-xl leading-relaxed">
              Leaving college is a big moment. We help you figure out the path that
              actually fits — uni, apprenticeship, or something else — without the
              pressure or the jargon.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-full bg-brass px-7 py-3.5 text-base font-medium text-char hover:bg-[#B58235] hover:-translate-y-0.5 transition-all shadow-[0_10px_24px_-10px_rgba(198,145,62,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2"
              >
                Book a free 15-min chat
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-[#C6D8CC]/40 px-7 py-3.5 text-base font-medium text-cream hover:bg-white/10 transition-colors"
              >
                See how it works
              </a>
            </div>

            {/* Trust chips — quick-scan proof points, not a wall of stats */}
            <ul className="mt-9 flex flex-wrap gap-2.5" aria-label="Why people trust Sage">
              <li className="chip bg-white/10 border-white/15 text-[#EFEAE0]">
                <span aria-hidden="true">💬</span> Free, no-pressure chat
              </li>
              <li className="chip bg-white/10 border-white/15 text-[#EFEAE0]">
                <span aria-hidden="true">⭐</span> 4.9/5 from students
              </li>
              <li className="chip bg-white/10 border-white/15 text-[#EFEAE0]">
                <span aria-hidden="true">🇬🇧</span> UK-wide, mostly online
              </li>
            </ul>
          </div>

          {/* Photo collage — the hero's signature element */}
          <div
            className="relative mx-auto w-full max-w-sm lg:max-w-none h-[380px] sm:h-[440px] lg:h-[460px]"
            aria-hidden="true"
          >
            <div className="photo-frame tilt-right absolute right-0 top-0 w-[72%] h-[72%] z-10">
              <img
                src="https://images.unsplash.com/photo-1758270705290-62b6294dd044?auto=format&fit=crop&w=900&q=80"
                alt=""
                loading="eager"
              />
            </div>
            <div className="photo-frame tilt-left absolute left-0 bottom-0 w-[54%] h-[46%] z-20">
              <img
                src="https://images.unsplash.com/photo-1577985043696-8bd54d9f093f?auto=format&fit=crop&w=700&q=80"
                alt=""
                loading="lazy"
              />
            </div>
            <span className="sticker sticker--pop z-30 left-2 top-6 lg:left-0">
              ✨ real talk, real options
            </span>
            <span className="sticker sticker--brass sticker--tilt-pos z-30 right-4 bottom-6">
              15 min · free
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
