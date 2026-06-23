'use client';

import { useMemo, useState } from "react";
import { MapPin, Phone, CalendarDays, Check, Facebook, Instagram, Users, Clock, AlertCircle, Loader2 } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import AegeanShader from "@/components/effects/AegeanShader";

// --- Constants for the reservation logic ---

const GUEST_OPTIONS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
const DURATION_OPTIONS = [
  { value: 60, labelKey: "formDuration60" as const },
  { value: 120, labelKey: "formDuration120" as const },
  { value: 180, labelKey: "formDuration180" as const },
];
const ZONE_OPTIONS = [
  { value: "restaurant", labelKey: "formZoneRestaurant" as const },
  { value: "terrace", labelKey: "formZoneTerrace" as const },
];

// Generate time slots for a given ISO date based on the opening hours:
//   Monday         = closed
//   Tue–Fri (2–5)  = 09:00 – 23:00 (last seating 22:30)
//   Saturday (6)   = 17:00 – 23:00 (last seating 22:30)
//   Sunday (0)     = 09:00 – 15:00 (last seating 14:30)
// Returns array of "HH:MM" strings, 30-min apart.
function generateTimeSlots(isoDate: string): string[] {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return [];
  const date = new Date(`${isoDate}T00:00:00`);
  const weekday = date.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat

  if (weekday === 1) return []; // Monday closed

  let startHour: number;
  let endHour: number;
  if (weekday >= 2 && weekday <= 5) {
    startHour = 9;
    endHour = 23;
  } else if (weekday === 6) {
    startHour = 17;
    endHour = 23;
  } else {
    startHour = 9;
    endHour = 15;
  }

  const slots: string[] = [];
  // Last seating = endHour - 30 min
  const lastSeatingMin = endHour * 60 - 30;
  for (let m = startHour * 60; m <= lastSeatingMin; m += 30) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    slots.push(
      `${h.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`
    );
  }
  return slots;
}

// Get weekday-based kitchen hours label
function getKitchenHoursLabel(isoDate: string): string | null {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const date = new Date(`${isoDate}T00:00:00`);
  const weekday = date.getDay();
  if (weekday === 1) return "closed";
  if (weekday === 6) return "sat";
  if (weekday === 0) return "sun";
  return "tuefri";
}

export default function Reservation() {
  const { t, lang } = useLang();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    zone: "restaurant" as "restaurant" | "terrace",
    guests: 2,
    guestsMore: false,
    duration: 120,
    date: "",
    time: "",
    notes: "",
  });

  const timeSlots = useMemo(() => generateTimeSlots(form.date), [form.date]);
  const kitchenHoursKey = useMemo(() => getKitchenHoursLabel(form.date), [form.date]);

  // Reset time when date changes (so a stale slot doesn't survive)
  const onDateChange = (newDate: string) => {
    setForm((prev) => {
      const newSlots = generateTimeSlots(newDate);
      const keepTime = newSlots.includes(prev.time) ? prev.time : "";
      return { ...prev, date: newDate, time: keepTime };
    });
  };

  const canSubmit =
    !submitting &&
    form.name.trim().length >= 3 &&
    // Phone must contain at least 7 digits (ignores spaces, dashes, parens, +)
    (form.phone.replace(/[^\d]/g, "").length >= 7) &&
    form.date &&
    form.time &&
    !form.guestsMore;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          zone: form.zone,
          guests: form.guests,
          duration: form.duration,
          date: form.date,
          time: form.time,
          notes: form.notes.trim(),
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "server_error");
      }
      setSubmitted(true);
    } catch {
      setError(t.formError);
    } finally {
      setSubmitting(false);
    }
  };

  const durationLabel = (val: number) => {
    const found = DURATION_OPTIONS.find((d) => d.value === val);
    return found ? t[found.labelKey] : `${val} min`;
  };

  const zoneLabel = (val: string) => {
    const found = ZONE_OPTIONS.find((z) => z.value === val);
    return found ? t[found.labelKey] : val;
  };

  // Success message with substitutions
  const successBody = t.formSuccessBody
    .replace("{people}", String(form.guests))
    .replace("{date}", form.date || "—")
    .replace("{time}", form.time || "—")
    .replace("{duration}", durationLabel(form.duration))
    .replace("{zone}", zoneLabel(form.zone));

  return (
    <section
      id="rezervari"
      className="relative overflow-hidden bg-deepsea px-4 py-16 text-white sm:px-6 md:px-10 lg:py-20"
    >
      {/* Animated Mediterranean-night shader (sparkles + waves + gradient mesh) */}
      <AegeanShader />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* Left: copy */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-lemon">
            {t.reservePill}
          </p>
          <h2 className="max-w-xl text-3xl font-normal leading-tight sm:text-4xl">
            {t.reserveTitle}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/72">
            {t.reserveBody}
          </p>

          <div className="mt-8 space-y-4 text-sm text-white/82">
            <p className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-lemon" />
              {t.reserveAddress}
            </p>
            <a
              href={`tel:${t.reservePhoneDisplay.replace(/\s/g, "")}`}
              className="flex items-center gap-3 transition-colors hover:text-white"
            >
              <Phone className="h-5 w-5 text-lemon" />
              {t.reservePhoneDisplay}
            </a>
            <a
              href="mailto:office@samos.restaurant"
              className="flex items-center gap-3 transition-colors hover:text-white"
            >
              <CalendarDays className="h-5 w-5 text-lemon" />
              office@samos.restaurant
            </a>
          </div>

          {/* Social buttons */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm font-semibold text-white/82">
              {t.findUsOn}:
            </span>
            <a
              href="https://www.facebook.com/samos4710"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Samos on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/8 text-white backdrop-blur-md transition-colors hover:bg-lemon hover:text-deepsea"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/samos4710"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Samos on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/8 text-white backdrop-blur-md transition-colors hover:bg-lemon hover:text-deepsea"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: form / success state */}
        <div className="rounded-lg bg-white p-5 text-deepsea shadow-soft sm:p-7">
          {submitted ? (
            <div className="text-center py-12">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-aegean/15 text-aegean">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold">{t.formSuccessTitle}</h3>
              <p className="mt-3 text-sm text-deepsea/70 max-w-sm mx-auto">
                {successBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    phone: "",
                    email: "",
                    zone: "restaurant",
                    guests: 2,
                    guestsMore: false,
                    duration: 120,
                    date: "",
                    time: "",
                    notes: "",
                  });
                }}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-aegean px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deepsea"
              >
                {t.formAgain}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* --- Step 1: Zone --- */}
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-deepsea">
                  {t.formZone}
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {ZONE_OPTIONS.map((z) => {
                    const active = form.zone === z.value;
                    return (
                      <button
                        key={z.value}
                        type="button"
                        onClick={() => setForm({ ...form, zone: z.value as "restaurant" | "terrace" })}
                        className={`h-12 rounded-md border px-4 text-sm font-semibold transition-colors ${
                          active
                            ? "border-aegean bg-aegean text-white"
                            : "border-deepsea/15 bg-white text-deepsea hover:border-aegean"
                        }`}
                      >
                        {t[z.labelKey]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* --- Step 2: Guests --- */}
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-deepsea">
                  {t.formGuests}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {GUEST_OPTIONS.map((n) => {
                    const active = !form.guestsMore && form.guests === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, guests: n, guestsMore: false })
                        }
                        className={`h-10 min-w-10 rounded-md border px-3 text-sm font-semibold transition-colors ${
                          active
                            ? "border-aegean bg-aegean text-white"
                            : "border-deepsea/15 bg-white text-deepsea hover:border-aegean"
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, guestsMore: true })}
                    className={`h-10 rounded-md border px-4 text-sm font-semibold transition-colors ${
                      form.guestsMore
                        ? "border-clay bg-clay text-white"
                        : "border-deepsea/15 bg-white text-deepsea hover:border-clay"
                    }`}
                  >
                    {t.formGuestsMore}
                  </button>
                </div>
                {form.guestsMore && (
                  <p className="mt-2 flex items-start gap-2 rounded-md bg-clay/8 px-3 py-2 text-xs text-deepsea/72">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                    {t.formGuestsMoreHelp}
                  </p>
                )}
              </fieldset>

              {/* --- Step 3: Duration --- */}
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-deepsea">
                  {t.formDuration}
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {DURATION_OPTIONS.map((d) => {
                    const active = form.duration === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setForm({ ...form, duration: d.value })}
                        className={`flex h-12 items-center justify-center gap-1.5 rounded-md border px-3 text-sm font-semibold transition-colors ${
                          active
                            ? "border-aegean bg-aegean text-white"
                            : "border-deepsea/15 bg-white text-deepsea hover:border-aegean"
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {t[d.labelKey]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* --- Step 4: Contact (Name / Phone / Email) --- */}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-semibold">
                  <span className="flex items-center gap-1">
                    {t.formName}
                    <span
                      className="text-clay"
                      title={t.formRequired}
                      aria-label={t.formRequired}
                    >
                      *
                    </span>
                  </span>
                  <input
                    required
                    type="text"
                    placeholder={t.formNamePlaceholder}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-12 rounded-md border border-deepsea/12 px-4 text-sm font-normal outline-none transition-colors focus:border-aegean"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">
                  <span className="flex items-center gap-1">
                    {t.formPhone}
                    <span
                      className="text-clay"
                      title={t.formRequired}
                      aria-label={t.formRequired}
                    >
                      *
                    </span>
                  </span>
                  <input
                    required
                    type="tel"
                    placeholder={t.formPhonePlaceholder}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="h-12 rounded-md border border-deepsea/12 px-4 text-sm font-normal outline-none transition-colors focus:border-aegean"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
                  {t.formEmail}
                  <input
                    type="email"
                    placeholder={t.formEmailPlaceholder}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="h-12 rounded-md border border-deepsea/12 px-4 text-sm font-normal outline-none transition-colors focus:border-aegean"
                  />
                </label>
              </div>

              {/* --- Step 5: Date --- */}
              <label className="grid gap-1.5 text-sm font-semibold">
                {t.formDate}
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => onDateChange(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="h-12 rounded-md border border-deepsea/12 px-4 text-sm font-normal outline-none transition-colors focus:border-aegean"
                />
              </label>

              {/* Monday-closed warning + kitchen-hours info */}
              {form.date && kitchenHoursKey === "closed" && (
                <div className="flex items-start gap-2 rounded-md bg-clay/8 px-4 py-3 text-sm text-deepsea/82">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  {t.formMondayClosed}
                </div>
              )}
              {form.date && kitchenHoursKey && kitchenHoursKey !== "closed" && (
                <p className="text-xs text-deepsea/55">
                  <span className="font-semibold">{t.formKitchenInfo}</span>{" "}
                  {kitchenHoursKey === "tuefri" && t.formKitchenTueFri}
                  {kitchenHoursKey === "sat" && t.formKitchenSat}
                  {kitchenHoursKey === "sun" && t.formKitchenSun}
                </p>
              )}

              {/* --- Step 6: Time (only enabled after date, and not Monday) --- */}
              <label className="grid gap-1.5 text-sm font-semibold">
                {t.formTime}
                <select
                  required
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  disabled={!form.date || kitchenHoursKey === "closed"}
                  className="h-12 rounded-md border border-deepsea/12 px-4 text-sm font-normal outline-none transition-colors focus:border-aegean disabled:cursor-not-allowed disabled:bg-salt disabled:text-deepsea/40"
                >
                  {!form.date && (
                    <option value="">{t.formTimePickFirst}</option>
                  )}
                  {form.date && kitchenHoursKey === "closed" && (
                    <option value="">{t.formTimeClosedDay}</option>
                  )}
                  {form.date && kitchenHoursKey !== "closed" && (
                    <>
                      <option value="">{t.formTimePick}</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </>
                  )}
                </select>
              </label>

              {/* Optional notes */}
              <label className="grid gap-1.5 text-sm font-semibold">
                {t.formNotes}
                <textarea
                  rows={2}
                  placeholder={t.formNotesPlaceholder}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="rounded-md border border-deepsea/12 px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-aegean resize-none"
                />
              </label>

              {/* Error message */}
              {error && (
                <p className="flex items-start gap-2 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-aegean px-6 text-sm font-semibold text-white transition-colors hover:bg-deepsea disabled:cursor-not-allowed disabled:bg-deepsea/30"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.formSubmitting}
                  </>
                ) : (
                  <>
                    <CalendarDays className="h-4 w-4" />
                    {t.formSubmit}
                  </>
                )}
              </button>

              <p className="text-center text-xs text-deepsea/45">
                <span className="text-clay">*</span> {t.formRequired} · {t.formPrivacy}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
