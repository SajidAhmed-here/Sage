const steps = [
  {
    number: "01",
    title: "A proper chat",
    body: "We start with a free 15-minute call. No forms the size of a novel — just you, us, and where you're at right now.",
  },
  {
    number: "02",
    title: "Map the options",
    body: "Uni, degree apprenticeship, higher tech, gap year that actually has a plan — we lay out what fits your grades, interests and life.",
  },
  {
    number: "03",
    title: "Move with confidence",
    body: "Applications, interviews, clearing, UCAS, CV tweaks. We stay with you until the next step feels solid.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 bg-paper"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-mid text-xs font-medium tracking-[0.24em] uppercase mb-3">
            How it works
          </p>
          <h2
            id="how-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-deep"
          >
            Three steps. Zero overwhelm.
          </h2>
          <p className="mt-4 text-muted text-lg max-w-xl">
            We keep it simple because the rest of your life is already complicated
            enough.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 sm:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative rounded-xl border border-[var(--rule)] bg-cream p-6 sm:p-7"
            >
              <span
                className="font-serif text-3xl font-semibold text-brass"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-deep">
                {step.title}
              </h3>
              <p className="mt-2 text-muted text-[15px] leading-relaxed">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
