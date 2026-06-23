import Hero from "@/components/Hero";
import InfoBar from "@/components/InfoBar";
import Menu from "@/components/Menu";
import Story from "@/components/Story";
import Reservation from "@/components/Reservation";
import { LanguageProvider } from "@/i18n/LanguageContext";
import SmoothScroll from "@/components/effects/SmoothScroll";

export default function Home() {
  return (
    <LanguageProvider>
      <SmoothScroll>
        <div className="min-h-screen bg-salt text-deepsea">
          <Hero />
          <InfoBar />
          <main>
            <Menu />
            <Story />
            <Reservation />
          </main>
        </div>
      </SmoothScroll>
    </LanguageProvider>
  );
}
