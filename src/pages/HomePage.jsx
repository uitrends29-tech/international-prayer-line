import SEO from "../components/common/SEO";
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
      <SEO
        title="International Prayer Line"
        description="International Prayer Line – God's Family. Sharing God's love, care, compassion and salvation through prayer and service."
        path="/"
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": "https://www.internationalprayerline.org/#organization",
          name: "International Prayer Line – God's Family",
          url: "https://www.internationalprayerline.org/",
          telephone: "+918754054789",
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+918754054789",
              contactType: "prayer support",
              areaServed: "IN",
              availableLanguage: ["English", "Hindi"],
            },
            {
              "@type": "ContactPoint",
              telephone: "+919677486631",
              contactType: "prayer support",
              areaServed: "IN",
            },
            {
              "@type": "ContactPoint",
              telephone: "+918124013328",
              contactType: "prayer support",
              areaServed: "IN",
            },
            {
              "@type": "ContactPoint",
              telephone: "+918754685724",
              contactType: "prayer support",
              areaServed: "IN",
            },
          ],
        })}
      </script>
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
