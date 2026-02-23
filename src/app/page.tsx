import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import RoomsArchGallery from "@/components/RoomsArchGallery";
import HeavenSlider from "@/components/HeavenSlider";
import StillnessSplitSection from "@/components/StillnessSplitSection";
import CuratedExperiences from "@/components/CuratedExperiences";
import GuestStories from "@/components/GuestStories";
import LocationMap from "@/components/LocationMap";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F1EE]">
      <NavBar />

      <HeroSection />

      <div className="-mt-12 relative z-30">
        <IntroSection />
      </div>

      <RoomsArchGallery />

      <HeavenSlider />

      <StillnessSplitSection />

      <CuratedExperiences />

      <GuestStories />

      <LocationMap />

      <FAQSection />

      <Footer />
    </main>
  );
}
