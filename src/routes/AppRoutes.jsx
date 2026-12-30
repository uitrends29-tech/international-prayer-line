import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import HomePage from "../pages/HomePage";

import { navigationData } from "../data/navigationData";
import PlaceholderPage from "../components/common/PlaceholderPage";

// ABOUT US PAGES
import AboutPage from "../pages/About/AboutPage";
// import EvangelismSoulWinningPage from "../pages/About/EvangelismSoulWinningPage";
import MissionVisionPage from "../pages/About/MissionVisionPage";
import MissionStatementPage from "../pages/About/MissionStatementPage";
import MissionFaithBeliefPage from "../pages/About/MissionFaithBeliefPage";
import OurGoalPage from "../pages/About/OurGoalPage";
import FounderPage from "../pages/Founder/FounderPage";
import FoundersTestimonyPage from "../pages/Founder/FoundersTestimonyPage";
import FoundersNewLifePage from "../pages/Founder/FoundersNewLifePage";
import FoundersWifeTestimonyPage from "../pages/Founder/FoundersWifeTestimonyPage";
import LetterFromFounderPage from "../pages/Founder/LetterFromFounderPage";
import PrayerTowerPage from "../pages/PrayerTower/PrayerTowerPage";
import OnlinePrayerTowerPage from "../pages/PrayerTower/OnlinePrayerTowerPage";
import PrayerAndCounsellingPage from "../pages/PrayerTower/PrayerAndCounsellingPage";
import OnlinePrayerMeetingsPage from "../pages/PrayerTower/OnlinePrayerMeetingsPage";
import ForgivenessOfSinsPage from "../pages/PrayerTower/ForgivenessOfSinsPage";
import SalvationPage from "../pages/PrayerTower/SalvationPage";
import SpiritualGrowthPage from "../pages/PrayerTower/SpiritualGrowthPage";
import FaithTillEndPage from "../pages/PrayerTower/FaithTillEndPage";
import BabyBlessingPage from "../pages/BabyBlessing/BabyBlessingPage";
import GiftOfChildPage from "../pages/BabyBlessing/GiftOfChildPage";
import ChildrenBlessingPage from "../pages/BabyBlessing/ChildrenBlessingPage";
import BabyBlessingsTestimoniesPage from "../pages/BabyBlessing/BabyBlessingsTestimoniesPage";
import HealingPage from "../pages/healing/HealingPage";
import PhysicalHealingPage from "../pages/healing/PhysicalHealingPage";
import MentalHealingPage from "../pages/healing/MentalHealingPage";
import SpiritualHealingPage from "../pages/healing/SpiritualHealingPage";
import CompleteDivineHealingPage from "../pages/healing/CompleteDivineHealingPage";
import DeliverancePage from "../pages/Deliverance/DeliverancePage";
import DeliveranceFromSinsPage from "../pages/Deliverance/DeliveranceFromSinsPage";
import DeliveranceFromWitchcraftPage from "../pages/Deliverance/DeliveranceFromWitchcraftPage";
import DeliveranceFromBondagesPage from "../pages/Deliverance/DeliveranceFromBondagesPage";
import DeliveranceFromLonelinessPage from "../pages/Deliverance/DeliveranceFromLonelinessPage";
import AnointingPage from "../pages/Anointing/AnointingPage";
import ReceiveAnointingPage from "../pages/Anointing/ReceiveAnointingPage";
import BaptismHolySpiritPage from "../pages/Anointing/BaptismHolySpiritPage";
import GiftsOfHolySpiritPage from "../pages/Anointing/GiftsOfHolySpiritPage";
import GuidanceHolySpiritPage from "../pages/Anointing/GuidanceHolySpiritPage";
import DivinePeacePage from "../pages/DivinePeace/DivinePeacePage";
import DivinePeaceSubmenu1Page from "../pages/DivinePeace/DivinePeaceSubmenu1Page";
import PeaceOfMindPage from "../pages/DivinePeace/PeaceOfMindPage";
import DivineComfortPage from "../pages/DivinePeace/DivineComfortPage";
import PeaceInFamilyPage from "../pages/DivinePeace/PeaceInFamilyPage";
import FamilyBlessingsPage from "../pages/FamilyBlessings/FamilyBlessingsPage";
import HusbandAndWifePage from "../pages/FamilyBlessings/HusbandAndWifePage";
import ParentsBlessingsPage from "../pages/FamilyBlessings/ParentsBlessingsPage";
import BrothersAndSistersPage from "../pages/FamilyBlessings/BrothersAndSistersPage";
import JobAndBusinessPage from "../pages/FamilyBlessings/JobAndBusinessPage";
import BrightFutureAndLifePartnerPage from "../pages/FamilyBlessings/BrightFutureAndLifePartnerPage";
import MiracleOfGodPage from "../pages/FamilyBlessings/MiracleOfGodPage";
import DivineProtectionPage from "../pages/DivineProtection/DivineProtectionPage";
import FromPowerOfDarknessPage from "../pages/DivineProtection/FromPowerOfDarknessPage";
import FromHarmsAndDangersPage from "../pages/DivineProtection/FromHarmsAndDangersPage";
import FromEnemiesPage from "../pages/DivineProtection/FromEnemiesPage";
import Donations from "../pages/Donation/Donations";
import GeneralDonation from "../pages/Donation/GeneralDonation";
import DonationForm from "../pages/Donations/DonationForm";
import Membership from "../pages/Membership/Membership";
import Contact from "../pages/Contact/Contact";
import PrayerRequest from "../pages/PrayerRequest/PrayerRequest";
import OnlineDonation from "../pages/Donations/OnlineDonation";
import EvangelismSoulWinningPage from "../pages/About/EvangelismSoulWinningPage";

function AppRoutes() {
  const implementedRoutes = {
    "/": <HomePage />,

    // ABOUT US
    "/about": <AboutPage />,
    "/about/mission-and-vision": <MissionVisionPage />,
    "/about/mission-statement": <MissionStatementPage />,
    "/about/mission-faith-and-belief": <MissionFaithBeliefPage />,
    "/about/our-goal": <OurGoalPage />,
    "/about/contact-us": <Contact />,
    "/founder": <FounderPage />,
    "/founder/founders-testimony": <FoundersTestimonyPage />,
    "/founder/founders-new-life": <FoundersNewLifePage />,
    "/founder/founders-wife-testimony": <FoundersWifeTestimonyPage />,
    "/founder/letter-from-the-founder": <LetterFromFounderPage />,
    "/prayer-tower": <PrayerTowerPage />,
    "/prayer-tower/online-prayer-tower": <OnlinePrayerTowerPage />,
    "/prayer-tower/prayer-and-counseling": <PrayerAndCounsellingPage />,
    "/prayer-tower/online-prayer-meetings": <OnlinePrayerMeetingsPage />,
    "/prayer-tower/forgiveness-of-sins": <ForgivenessOfSinsPage />,
    "/prayer-tower/salvation": <SalvationPage />,
    "/prayer-tower/for-spiritual-growth": <SpiritualGrowthPage />,
    "/prayer-tower/faith-till-end": <FaithTillEndPage />,
    "/baby-blessing": <BabyBlessingPage />,
    "/baby-blessing/gift-of-child": <GiftOfChildPage />,
    "/baby-blessing/children-blessing": <ChildrenBlessingPage />,
    "/baby-blessing/baby-blessings-testimonies": (
      <BabyBlessingsTestimoniesPage />
    ),
    "/divine-healing": <HealingPage />,
    "/divine-healing/physical-healing": <PhysicalHealingPage />,
    "/divine-healing/mental-healing": <MentalHealingPage />,
    "/divine-healing/spiritual-healing": <SpiritualHealingPage />,
    "/divine-healing/complete-divine-healing": <CompleteDivineHealingPage />,
    "/deliverance": <DeliverancePage />,
    "/deliverance/deliverance-from-sins": <DeliveranceFromSinsPage />,
    "/deliverance/from-witchcraft": <DeliveranceFromWitchcraftPage />,
    "/deliverance/from-bondages-of-devil": <DeliveranceFromBondagesPage />,
    "/deliverance/from-loneliness-and-suicidal-spirit": (
      <DeliveranceFromLonelinessPage />
    ),
    "/anointing": <AnointingPage />,
    "/anointing/baptism-of-the-holy-spirit": <BaptismHolySpiritPage />,
    "/anointing/receive-anointing": <ReceiveAnointingPage />,
    "/anointing/gifts-of-the-holy-spirit": <GiftsOfHolySpiritPage />,
    "/anointing/guidance-of-the-holy-spirit": <GuidanceHolySpiritPage />,
    "/divine-peace": <DivinePeacePage />,
    "/divine-peace/divine-peace": <DivinePeaceSubmenu1Page />,
    "/divine-peace/peace-of-mind": <PeaceOfMindPage />,
    "/divine-peace/divine-comfort": <DivineComfortPage />,
    "/divine-peace/peace-in-family": <PeaceInFamilyPage />,
    "/family-blessings": <FamilyBlessingsPage />,
    "/family-blessings/husband-and-wife": <HusbandAndWifePage />,
    "/family-blessings/blessings-parents": <ParentsBlessingsPage />,
    "/family-blessings/brothers-and-sisters": <BrothersAndSistersPage />,
    "/family-blessings/job-and-business": <JobAndBusinessPage />,
    "/family-blessings/bright-future-and-life-partner": (
      <BrightFutureAndLifePartnerPage />
    ),
    "/family-blessings/miracle-of-god": <MiracleOfGodPage />,
    "/divine-protection": <DivineProtectionPage />,
    "/divine-protection/from-power-of-darkness": <FromPowerOfDarknessPage />,
    "/divine-protection/from-harms-and-dangers": <FromHarmsAndDangersPage />,
    "/divine-protection/from-enemies": <FromEnemiesPage />,
    "/donation": <Donations />,
    "/donation/general-donation": <GeneralDonation />,
    "/donation/online-donation": <OnlineDonation />,
    "/donation/donation-form": <DonationForm />,
    "/donation/membership-form": <Membership />,
  };

  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* HOME */}
        <Route path="/" element={<HomePage />} />

        {/* EVANGELISM AND SOUL WINNING */}
        <Route
          path="/about/evangelism-and-soul-winning"
          element={<EvangelismSoulWinningPage />}
        />

        <Route path="/prayer-request" element={<PrayerRequest />} />

        {/* MAIN MENU AND SUBMENU ROUTES */}
        {navigationData.flatMap((menu) => [
          ...(menu.path !== "/" &&
          menu.path !== "/about/evangelism-and-soul-winning"
            ? [
                <Route
                  key={menu.path}
                  path={menu.path}
                  element={
                    implementedRoutes[menu.path] || (
                      <PlaceholderPage title={menu.title} />
                    )
                  }
                />,
              ]
            : []),

          ...menu.children
            .filter(
              (child) => child.path !== "/about/evangelism-and-soul-winning",
            )
            .map((child) => (
              <Route
                key={child.path}
                path={child.path}
                element={
                  implementedRoutes[child.path] || (
                    <PlaceholderPage title={child.title} />
                  )
                }
              />
            )),
        ])}

        {/* UNKNOWN ROUTES */}
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
