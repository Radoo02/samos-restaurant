'use client';

import { Sparkles, CalendarDays, Utensils, ChefHat } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import Navbar from "@/components/Navbar";
import ParallaxHero from "@/components/effects/ParallaxHero";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="relative min-h-[88svh] overflow-hidden">
      {/* Background image with mouse parallax 3D */}
      <ParallaxHero max={16}>
        <img
          src={HERO_IMAGE}
          alt=""
          className="block h-full w-full object-cover"
        />
      </ParallaxHero>

      {/* Gradient overlays (matching the source design) */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,251,247,0.62),rgba(248,251,247,0.22)_42%,rgba(7,59,92,0.74))]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_25%,rgba(244,201,93,0.28),transparent_28%),linear-gradient(90deg,rgba(248,251,247,0.76),rgba(248,251,247,0.1)_58%)]" />

      <Navbar />

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[88svh] flex-col justify-center px-4 pb-28 pt-24 sm:px-6 md:px-10 lg:max-w-4xl">
        {/* Badge */}
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/70 bg-white/74 px-4 py-2 text-sm font-semibold text-deepsea shadow-sm backdrop-blur-md">
          <Sparkles className="h-4 w-4 text-clay" />
          {t.heroBadge}
        </div>

        {/* Headline — first line "Samos" big, second line in aegean */}
        <h1 className="max-w-4xl text-5xl font-normal leading-[0.95] text-deepsea sm:text-6xl md:text-7xl lg:text-8xl">
          {t.heroTitleLine1}
          <span className="block text-aegean">{t.heroTitleLine2}</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-xl text-base leading-relaxed text-deepsea/78 sm:text-lg">
          {t.heroSubtitle}
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#rezervari"
            className="inline-flex items-center gap-2 rounded-full bg-aegean px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-deepsea"
          >
            <CalendarDays className="h-4 w-4" />
            {t.heroCtaReserve}
          </a>
          <a
            href="#meniu"
            className="inline-flex items-center gap-2 rounded-full bg-white/78 px-6 py-3 text-sm font-semibold text-deepsea shadow-sm backdrop-blur-md transition-colors hover:bg-white"
          >
            <Utensils className="h-4 w-4" />
            {t.heroCtaMenu}
          </a>
        </div>
      </div>

      {/* Bottom strip: chef recommendation (atmosphere player removed) */}
      <div className="absolute bottom-6 left-4 right-4 z-10 sm:left-6 sm:right-6 md:left-10 md:right-10">
        <div className="max-w-sm text-white">
          <div className="mb-3 flex items-center gap-2">
            <ChefHat className="h-4 w-4" />
            <span className="text-sm font-semibold">{t.chefRecLabel}</span>
          </div>
          <p className="text-sm leading-relaxed text-white/86">
            {t.chefRecText}
          </p>
        </div>
      </div>
    </section>
  );
}
