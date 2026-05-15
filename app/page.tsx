import HeroSection from "@/components/home/HeroSection";
import ImpactStrip from "@/components/home/ImpactStrip";
import MissionTeaser from "@/components/home/MissionTeaser";
import AcademicTeaser from "@/components/home/AcademicTeaser";
import PhoenixBanner from "@/components/home/PhoenixBanner";
import StemTeaser from "@/components/home/StemTeaser";
import FacilitiesTeaser from "@/components/home/FacilitiesTeaser";
import PartnersStrip from "@/components/home/PartnersStrip";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ImpactStrip />
      <MissionTeaser />
      <AcademicTeaser />
      <PhoenixBanner />
      <StemTeaser />
      <FacilitiesTeaser />
      <PartnersStrip />
    </>
  );
}
