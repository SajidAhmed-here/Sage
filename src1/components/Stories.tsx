import { Avatar } from "./Avatar";

const stories = [
  {
    quote:
      "I was stuck between nursing and something in tech. One conversation and I finally had a shortlist that made sense for me, not for my mates.",
    name: "Aisha",
    detail: "College leaver · West Midlands",
  },
  {
    quote:
      "My personal statement went from ‘meh’ to something I was actually proud to send. Got offers from three unis I didn’t think were realistic.",
    name: "Jamie",
    detail: "Now studying Psychology",
  },
  {
    quote:
      "They didn’t try to sell me uni when an apprenticeship fitted better. That honesty made the whole process feel less scary.",
    name: "Priya",
    detail: "Degree apprentice · Manchester",
  },
];

export function Stories() {
  return (
    <section
      id="stories"
      className="py-20 sm:py-24 bg-paper"
      aria-labelledby="stories-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-mid text-xs font-medium tracking-[0.24em] uppercase mb-3">
            Real conversations
          </p>
          <h2
            id="stories-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-deep"
          >
            What people say after a chat
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <blockquote
              key={s.name}
              className="flex flex-col rounded-xl border border-[var(--rule)] bg-cream p-6 sm:p-7"
            >
              <p className="text-char text-[15px] leading-relaxed flex-1">
                “{s.quote}”
              </p>
              <footer className="mt-6 pt-5 border-t border-[var(--rule)] flex items-center gap-3">
                <Avatar name={s.name} />
                <div>
                  <cite className="not-italic font-medium text-deep block">{s.name}</cite>
                  <p className="text-sm text-muted mt-0.5">{s.detail}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
