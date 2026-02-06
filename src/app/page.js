import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import MenuMarquee from "@/components/MenuMarquee";
import Experience from "@/components/Experience";
import Location from "@/components/Location";

export default function Home() {
  return (
    <main className="min-h-screen bg-theme-cream selection:bg-theme-coffee/20 selection:text-theme-charcoal">
      <Header />
      <Hero />
      <MenuMarquee />
      <Experience />
      <Location />
      <Footer />
    </main>
  );
}
