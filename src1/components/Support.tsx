const areas = [
  {
    title: "Higher study routes",
    body: "Undergraduate degrees, foundation years, higher apprenticeships, HNCs/HNDs. We help you weigh the real costs, entry requirements and outcomes — not just the brochure claims.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    title: "Career clarity",
    body: "Still deciding between 'something with people' and 'something with numbers'? We run practical conversations that turn vague ideas into shortlists you can actually act on.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Applications & interviews",
    body: "Personal statements, UCAS, clearing, assessment centres, apprenticeship applications. We review, refine and practise with you so you show up as yourself — just clearer.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Parents & carers",
    body: "Families often have questions too. We can include a joint session so everyone understands the options without the kitchen-table stress.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

export function Support() {
  return (
    <section
      id="support"
      className="py-20 sm:py-24 bg-cream"
      aria-labelledby="support-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-mid text-xs font-medium tracking-[0.24em] uppercase mb-3">
            What we do
          </p>
          <h2
            id="support-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-deep"
          >
            Support that meets you where you are
          </h2>
          <p className="mt-4 text-muted text-lg max-w-xl">
            We don’t push one path. We help you understand the full map so you can
            choose with your eyes open.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {areas.map((area, i) => (
            <article
              key={area.title}
              className="rounded-xl border border-[var(--rule)] bg-paper p-6 sm:p-8 hover:border-mid/40 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgba(31,36,34,0.35)] transition-all"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-lg text-deep"
                style={{
                  background: i % 2 === 0 ? "var(--soft-green)" : "var(--pop-soft)",
                  color: i % 2 === 0 ? "var(--deep)" : "var(--pop)",
                }}
              >
                {area.icon}
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-deep">
                {area.title}
              </h3>
              <p className="mt-2 text-muted text-[15px] leading-relaxed">
                {area.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
