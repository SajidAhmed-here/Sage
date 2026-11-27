import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { FAQ } from "@/components/FAQ";
import img from "@/assets/photos/phone-call-smile.jpg";

export const metadata: Metadata = {
  title: "FAQ | Sage Education Consultancy",
  description:
    "Is it free, how is Sage paid, can you guarantee a place, am I too old, what if I don't have A-levels, and what happens to my details.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return (
    <PageShell
      crumb="FAQ"
      line1="Questions,"
      line2="answered."
      intro="The things people ask us most, including the awkward ones about money and guarantees."
      image={img}
      imageAlt="A smiling woman holding notebooks outside a brick building"
      focus="65% 30%"
    >
      <FAQ heading={false} />
    </PageShell>
  );
}
