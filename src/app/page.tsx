import { About } from "@/components/About";
import { DayAtNest } from "@/components/DayAtNest";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import { VideoMoments } from "@/components/VideoMoments";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Features />
        <DayAtNest />
        <VideoMoments />
        <Testimonials />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
