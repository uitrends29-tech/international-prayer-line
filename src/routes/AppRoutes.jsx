import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import HomePage from "../pages/HomePage";

import { navigationData } from "../data/navigationData";
import PlaceholderPage from "../components/common/PlaceholderPage";

// ABOUT US PAGES
import AboutPage from "../pages/About/AboutPage";
import EvangelismSoulWinningPage from "../pages/about/EvangelismSoulWinningPage";
import MissionVisionPage from "../pages/about/MissionVisionPage";
import MissionStatementPage from "../pages/about/MissionStatementPage";
import MissionFaithBeliefPage from "../pages/about/MissionFaithBeliefPage";
import OurGoalPage from "../pages/about/OurGoalPage";
import ContactUsPage from "../pages/about/ContactUsPage";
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

function AppRoutes() {
  const implementedRoutes = {
    "/": <HomePage />,

    // ABOUT US
    "/about": <AboutPage />,
    "/about/mission-and-vision": <MissionVisionPage />,
    "/about/mission-statement": <MissionStatementPage />,
    "/about/mission-faith-and-belief": <MissionFaithBeliefPage />,
    "/about/our-goal": <OurGoalPage />,
    "/about/contact-us": <ContactUsPage />,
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
    "/deliverance/from-loneliness-and-suicidal-spirit": <DeliveranceFromLonelinessPage />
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
