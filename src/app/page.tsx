import { Header } from "@/components/Header";
import { HeroSlider } from "@/components/HeroSlider";
import { Discover, Facts, Routes, Split, Steps } from "@/components/sections";
import { MythSlider, PeopleCarousel } from "@/components/carousels";
import { FAQ } from "@/components/FAQ";
import { PopularCourses } from "@/components/PopularCourses";
import { BookCTA } from "@/components/BookCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <HeroSlider />
        <Discover />
        <Split />
        <Steps />
        <Routes />
        <PopularCourses />
        <PeopleCarousel />
        <MythSlider />
        <Facts />
        <FAQ limit={5} />
        <BookCTA />
      </main>
      <Footer />
    </>
  );
}
