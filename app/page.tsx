import { GlobalNav } from "@/components/global-nav";
import { GlobalFooter } from "@/components/global-footer";
import { HomeHero } from "@/components/pages/home/section-hero";
import { HomeTheGap } from "@/components/pages/home/section-gap";
import { HomeWhatWeDo } from "@/components/pages/home/section-what-we-do";
import { HomeThePlatform } from "@/components/pages/home/section-the-platform";
import { HomeSelectedWork } from "@/components/pages/home/section-selected-work";
import { HomeWhatChanges } from "@/components/pages/home/section-what-changes";
import { HomeGetStarted } from "@/components/pages/home/section-get-started";

export default function Home() {
  return (
    <>
      <GlobalNav />
      <main>
        <HomeHero />
        <HomeTheGap />
        <HomeWhatWeDo />
        <HomeThePlatform />
        <HomeSelectedWork />
        <HomeWhatChanges />
        <HomeGetStarted />
      </main>
      <GlobalFooter />
    </>
  );
}
