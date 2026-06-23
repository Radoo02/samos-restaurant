'use client';

import { useState } from "react";
import { ChevronRight, Info, X, Flame } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { menuCategories, allergenLegend, AllergenCode } from "@/i18n/menuData";
import { Lang } from "@/i18n/translations";
import Tilt3D from "@/components/effects/Tilt3D";

const FEATURED_DISHES = [
  {
    key: "samos" as const,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "kreta" as const,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "calamari" as const,
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Menu() {
  const { t, lang } = useLang();
  const [activeCat, setActiveCat] = useState(menuCategories[0].id);
  const [allergenOpen, setAllergenOpen] = useState(false);

  const current =
    menuCategories.find((c) => c.id === activeCat) ?? menuCategories[0];

  const featured: { key: "samos" | "kreta" | "calamari"; data: typeof t.featuredSamosTeller }[] = [
    { key: "samos", data: t.featuredSamosTeller },
    { key: "kreta", data: t.featuredKretaTeller },
    { key: "calamari", data: t.featuredCalamari },
  ];

  return (
    <section id="meniu" className="bg-salt px-4 py-16 sm:px-6 md:px-10 lg:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase text-clay">
              {t.menuPill}
            </p>
            <h2 className="max-w-2xl text-3xl font-normal leading-tight text-deepsea sm:text-4xl">
              {t.menuTitle}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAllergenOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-aegean/20 bg-white px-4 py-2 text-sm font-semibold text-aegean shadow-sm transition-colors hover:bg-aegean hover:text-white"
            >
              <Info className="h-4 w-4" />
              {t.menuAllergenInfo}
            </button>
            <a
              href="#rezervari"
              className="hidden items-center gap-2 text-sm font-semibold text-aegean sm:inline-flex"
            >
              {t.menuPlanLink}
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Featured dish cards (house recommendations) */}
        <div className="mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-deepsea/50">
            {t.menuFeaturedLabel}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map(({ key, data }) => {
              const img = FEATURED_DISHES.find((f) => f.key === key)?.img ?? "";
              return (
                <Tilt3D
                  key={key}
                  max={8}
                  scale={1.03}
                  className="group overflow-hidden rounded-lg border border-aegean/10 bg-white shadow-sm"
                >
                  <article>
                    <div className="aspect-[4/3] overflow-hidden bg-aegean/10">
                      <img
                        src={img}
                        alt={data.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        style={{ transform: "translateZ(40px)" }}
                      />
                    </div>
                    <div className="p-5" style={{ transform: "translateZ(20px)" }}>
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <h3 className="text-xl font-semibold text-deepsea">
                          {data.name}
                        </h3>
                        <span className="shrink-0 text-sm font-semibold text-clay">
                          {data.price}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-deepsea/68">
                        {data.desc}
                      </p>
                    </div>
                  </article>
                </Tilt3D>
              );
            })}
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {menuCategories.map((cat) => {
            const isActive = cat.id === activeCat;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-aegean text-white shadow-soft"
                    : "border border-aegean/15 bg-white text-deepsea hover:border-aegean hover:text-aegean"
                }`}
              >
                {cat.locales[lang]}
              </button>
            );
          })}
        </div>

        {/* Active category dish list */}
        <div className="rounded-lg border border-aegean/10 bg-white p-5 shadow-sm sm:p-8">
          <h3 className="mb-6 text-2xl font-semibold text-deepsea">
            {current.locales[lang]}
          </h3>

          <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
            {current.dishes.map((dish) => {
              const loc = dish.locales[lang];
              return (
                <div
                  key={dish.id}
                  className="border-b border-deepsea/8 pb-4 last:border-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h4 className="text-base font-semibold text-deepsea">
                          {loc.name}
                        </h4>
                        {dish.allergens && dish.allergens.length > 0 && (
                          <span className="text-xs font-medium text-deepsea/40">
                            ({dish.allergens.join(", ")})
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-deepsea/62">
                        {loc.desc}
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-fustat text-base font-semibold text-clay tabular-nums">
                      {dish.price}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Optional notes for certain categories */}
          {current.id === "pizza" && (
            <p className="mt-6 rounded-md bg-salt px-4 py-3 text-xs text-deepsea/60">
              {t.menuAddTopping}
            </p>
          )}
          {current.id === "salate" && (
            <p className="mt-6 rounded-md bg-salt px-4 py-3 text-xs text-deepsea/60">
              {t.menuOptionalPita}
            </p>
          )}
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-deepsea/45">
          {t.menuAllergenLegendIntro}{" "}
          <button
            type="button"
            onClick={() => setAllergenOpen(true)}
            className="font-semibold text-aegean underline-offset-2 hover:underline"
          >
            {t.menuAllergenLegend} →
          </button>
        </p>
      </div>

      {/* Allergen legend modal */}
      {allergenOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-deepsea/55 p-4 backdrop-blur-sm"
          onClick={() => setAllergenOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-deepsea">
                {t.menuAllergenLegend}
              </h3>
              <button
                type="button"
                onClick={() => setAllergenOpen(false)}
                aria-label={t.menuAllergenClose}
                className="flex h-9 w-9 items-center justify-center rounded-full text-deepsea/60 transition-colors hover:bg-salt hover:text-deepsea"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-4 text-sm text-deepsea/70">
              {t.menuAllergenLegendIntro}
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {allergenLegend.map(({ code, key }) => (
                <li
                  key={code}
                  className="flex items-start gap-3 rounded-md border border-deepsea/8 bg-salt px-3 py-2.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aegean/12 text-xs font-bold text-aegean">
                    {code}
                  </span>
                  <span className="text-sm text-deepsea/82">
                    {/* @ts-expect-error dynamic key lookup is intentional */}
                    {t[key]}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-2 rounded-md bg-clay/8 px-4 py-3">
              <Flame className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <p className="text-xs leading-relaxed text-deepsea/65">
                {t.menuAllergenNotes}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAllergenOpen(false)}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-aegean px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-deepsea sm:w-auto sm:px-8"
            >
              {t.menuAllergenClose}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
