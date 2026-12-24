import { Hero } from "@/sections/Hero";
import { JourneyDashboard } from "@/features/dashboard/JourneyDashboard";
import { AppsSection } from "@/sections/AppsSection";
import { ComparisonSection } from "@/sections/ComparisonSection";
import { ChallengeSection } from "@/sections/ChallengeSection";
import { CuriositiesSection } from "@/sections/CuriositiesSection";
import { TipsSection } from "@/sections/TipsSection";
import { AboutSection } from "@/sections/AboutSection";
import { activityTotals } from "@/data/activityTotals";

export default function Home() {
  return (
    <>
      <Hero />
      <JourneyDashboard totals={activityTotals()} />
      <AppsSection />
      <ComparisonSection />
      <ChallengeSection />
      <CuriositiesSection />
      <TipsSection />
      <AboutSection />
    </>
  );
}
