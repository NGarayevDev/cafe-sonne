import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import MenuPreview from "@/components/home/MenuPreview";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <Testimonials />
      <CTASection />
    </>
  );
}
