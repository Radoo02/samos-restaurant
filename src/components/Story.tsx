'use client';

import { Star, Fish, Wine, Waves } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import Tilt3D from "@/components/effects/Tilt3D";

const STORY_IMG =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80";

export default function Story() {
  const { t } = useLang();

  const stats = [
    { icon: Fish, title: t.storyStat1Title, sub: t.storyStat1Sub },
    { icon: Wine, title: t.storyStat2Title, sub: t.storyStat2Sub },
    { icon: Waves, title: t.storyStat3Title, sub: t.storyStat3Sub },
  ];

  return (
    <section
      id="poveste"
      className="bg-white px-4 py-16 sm:px-6 md:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        {/* Left: image with badge — wrapped in Tilt3D for interactive 3D tilt */}
        <Tilt3D
          max={7}
          scale={1.02}
          className="relative overflow-hidden rounded-lg shadow-soft"
        >
          <img
            src={STORY_IMG}
            alt="Warm restaurant interior"
            className="aspect-[5/4] h-full w-full object-cover"
            style={{ transform: "translateZ(30px)" }}
          />
          <div
            className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/82 px-4 py-2 text-sm font-semibold text-deepsea backdrop-blur-md"
            style={{ transform: "translateZ(60px)" }}
          >
            <Star className="h-4 w-4 fill-lemon text-lemon" />
            {t.storyImageBadge}
          </div>
        </Tilt3D>

        {/* Right: story + stat cards */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-clay">
            {t.storyPill}
          </p>
          <h2 className="max-w-2xl text-3xl font-normal leading-tight text-deepsea sm:text-4xl">
            {t.storyTitle}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-deepsea/70">
            {t.storyBody}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {stats.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="rounded-lg border border-aegean/10 bg-salt p-4"
              >
                <Icon className="mb-5 h-5 w-5 text-aegean" />
                <p className="text-2xl font-semibold text-deepsea">{title}</p>
                <p className="mt-1 text-sm text-deepsea/62">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
