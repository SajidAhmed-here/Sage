import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Support } from "@/components/Support";
import { CampusLife } from "@/components/CampusLife";
import { Stories } from "@/components/Stories";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { BookCTA } from "@/components/BookCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Support />
        <CampusLife />
        <Stories />
        <Reviews />
        <FAQ />
        <BookCTA />
      </main>
      <Footer />
    </>
  );
}
