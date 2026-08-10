"use client";

import { Avatar } from "./Avatar";

const reviews = [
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
  {
    quote:
      "Clearing felt chaotic until we talked it through. Had a plan by the end of the call and an offer the week after.",
    name: "Lewis",
    detail: "College leaver · Bristol",
  },
  {
    quote:
      "My parents joined the first chat and it stopped the kitchen-table arguments. Everyone finally understood the options.",
    name: "Sofia",
    detail: "Now at uni · London",
  },
  {
    quote:
      "Proper practical help with UCAS and interviews. No fluff, just clear next steps I could actually follow.",
    name: "Callum",
    detail: "Apprenticeship · Leeds",
  },
];

function ReviewCard({
  quote,
  name,
  detail,
}: {
  quote: string;
  name: string;
  detail: string;
}) {
  return (
    <figure className="w-[320px] sm:w-[360px] shrink-0 rounded-xl border border-[rgba(47,74,60,0.14)] bg-[#F6F4EF] p-6 sm:p-7">
      <blockquote className="text-[#1F2422] text-[15px] leading-relaxed">
        “{quote}”
      </blockquote>
      <figcaption className="mt-5 pt-4 border-t border-[rgba(47,74,60,0.12)] flex items-center gap-3">
        <Avatar name={name} size={36} />
        <div>
          <p className="font-medium text-[#2F4A3C]">{name}</p>
          <p className="text-sm text-[#5C8570] mt-0.5">{detail}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  // Duplicate the list so the loop is seamless
  const track = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-white overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[#5C8570] text-xs font-medium tracking-[0.24em] uppercase mb-3">
            Student reviews
          </p>
          <h2
            id="reviews-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#2F4A3C]"
          >
            What college leavers say
          </h2>
          <p className="mt-4 text-[#4a544f] text-lg max-w-xl">
            Real conversations, real next steps. Here’s a few of the people we’ve
            helped figure things out.
          </p>
        </div>
      </div>

      {/* Marquee – continuous right → left */}
      <div
        className="mt-12 relative"
        aria-label="Scrolling student reviews"
      >
        {/* Soft edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-white to-transparent"
          aria-hidden="true"
        />

        <div className="overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee">
            {track.map((r, i) => (
              <ReviewCard
                key={`${r.name}-${i}`}
                quote={r.quote}
                name={r.name}
                detail={r.detail}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
