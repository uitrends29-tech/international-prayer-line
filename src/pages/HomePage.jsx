import BiblePromisesSection from "../components/home/BiblePromisesSection";
import FamilyInvitationSection from "../components/home/FamilyInvitationSection";
import FinalInvitationSection from "../components/home/FinalInvitationSection";
import HeartfeltMission from "../components/home/HeartfeltMission";
import HeroSlider from "../components/home/HeroSlider";
import HomeIntro from "../components/home/HomeIntro";
import OnlinePrayerSection from "../components/home/OnlinePrayerSection";
import PrayerContactDetails from "../components/home/PrayerContactDetails";
import PrayerContactSection from "../components/home/PrayerContactSection";
import PrayerRequestWelcome from "../components/home/PrayerRequestWelcome";
import SpecialMinistriesSection from "../components/home/SpecialMinistriesSection";
import SpecialPrayerSection from "../components/home/SpecialPrayerSection";
import VideoContentSection from "../components/home/VideoContentSection";

export default function HomePage() {
  return (
    <main className="home-page">
      {/* 1. Homepage introduction */}
      <HeroSlider />
      <HomeIntro />

      {/* 2. Online prayer contact numbers and first video section */}
      <PrayerContactSection />
      <VideoContentSection />

      {/* 3. Main ministry content */}
      <HeartfeltMission />
      <PrayerRequestWelcome />
      <SpecialMinistriesSection />
      <OnlinePrayerSection />
      <BiblePromisesSection />
      <SpecialPrayerSection />
      <PrayerContactDetails />
      <FamilyInvitationSection />
      {/* 4. Final invitation */}
      <FinalInvitationSection />
    </main>
  );
}
