import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Allowed values — keep in sync with the form
const ZONES = ["restaurant", "terrace"] as const;
const DURATIONS = [60, 120, 180] as const;
const MAX_GUESTS = 14;

interface ReservationPayload {
  name?: string;
  phone?: string;
  email?: string;
  zone?: string;
  guests?: number | string;
  duration?: number | string;
  date?: string;
  time?: string;
  notes?: string;
  lang?: string;
}

function isValidTimeSlot(dateStr: string, timeStr: string): boolean {
  // Verify the chosen slot fits within the opening hours for that weekday.
  // Mon = closed, Tue–Fri = 09:00–23:00, Sat = 17:00–23:00, Sun & holidays = 09:00–15:00
  // Last seating = 30 min before close.
  const date = new Date(`${dateStr}T00:00:00`);
  const weekday = date.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  if (weekday === 1) return false; // Monday closed

  const [hh, mm] = timeStr.split(":").map(Number);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return false;
  const minutes = hh * 60 + mm;

  let openMin = 0;
  let closeMin = 0;
  if (weekday >= 2 && weekday <= 5) {
    openMin = 9 * 60;
    closeMin = 23 * 60 - 30;
  } else if (weekday === 6) {
    openMin = 17 * 60;
    closeMin = 23 * 60 - 30;
  } else {
    openMin = 9 * 60;
    closeMin = 15 * 60 - 30;
  }
  return minutes >= openMin && minutes <= closeMin;
}

function buildEmailBody(p: {
  name: string;
  phone: string;
  email: string;
  zone: string;
  guests: number;
  duration: number;
  date: string;
  time: string;
  notes: string;
}) {
  const zoneLabel = p.zone === "terrace" ? "Terrasse" : "Restaurant";
  const durationLabel =
    p.duration === 60 ? "60 Min" : p.duration === 120 ? "2 Std" : "3 Std";
  return `NEUE RESERVIERUNG — Samos Restaurant
=================================

Name:     ${p.name}
Telefon:  ${p.phone}
E-Mail:   ${p.email || "—"}

Bereich:    ${zoneLabel}
Personen:   ${p.guests}
Dauer:      ${durationLabel}
Datum:      ${p.date}
Uhrzeit:    ${p.time}

Notizen:    ${p.notes || "—"}

Eingegangen: ${new Date().toLocaleString("de-AT")}
`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ReservationPayload;

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const zone = body.zone;
    const guests = Number(body.guests);
    const duration = Number(body.duration);
    const date = body.date ?? "";
    const time = body.time ?? "";
    const notes = (body.notes ?? "").trim() || null;
    const email = (body.email ?? "").trim() || null;
    const lang = body.lang === "en" || body.lang === "it" ? body.lang : "de";

    if (!name || name.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: "invalid_name" },
        { status: 400 }
      );
    }
    // Phone: at least 7 digits (ignores spaces, dashes, parens, +, etc.)
    const phoneDigits = phone.replace(/[^\d]/g, "");
    if (phoneDigits.length < 7) {
      return NextResponse.json(
        { ok: false, error: "invalid_phone" },
        { status: 400 }
      );
    }
    if (!ZONES.includes(zone as (typeof ZONES)[number])) {
      return NextResponse.json(
        { ok: false, error: "invalid_zone" },
        { status: 400 }
      );
    }
    if (!Number.isFinite(guests) || guests < 1 || guests > MAX_GUESTS) {
      return NextResponse.json(
        { ok: false, error: "invalid_guests" },
        { status: 400 }
      );
    }
    if (!DURATIONS.includes(duration as (typeof DURATIONS)[number])) {
      return NextResponse.json(
        { ok: false, error: "invalid_duration" },
        { status: 400 }
      );
    }
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { ok: false, error: "invalid_date" },
        { status: 400 }
      );
    }
    if (!/^\d{2}:\d{2}$/.test(time) || !isValidTimeSlot(date, time)) {
      return NextResponse.json(
        { ok: false, error: "invalid_time" },
        { status: 400 }
      );
    }

    const reservation = await db.reservation.create({
      data: {
        name,
        phone,
        email,
        zone: zone as string,
        guests,
        duration,
        date,
        time,
        notes,
        lang,
        status: "pending",
      },
    });

    const emailBody = buildEmailBody({
      name,
      phone,
      email: email ?? "",
      zone: zone as string,
      guests,
      duration,
      date,
      time,
      notes: notes ?? "",
    });

    try {
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        const nodemailer = await import("nodemailer");
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT ?? 587),
          secure: Number(process.env.SMTP_PORT ?? 587) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from:
            process.env.SMTP_FROM ||
            "Samos Website <no-reply@samos.restaurant>",
          to: process.env.RESERVATION_TO_EMAIL || "radoo8222@gmail.com",
          subject: `Neue Reservierung — ${name} · ${guests} P · ${date} ${time}`,
          text: emailBody,
        });
        console.log(`[reservation] Email sent to ${process.env.RESERVATION_TO_EMAIL} for ${name}`);
      } else {
        console.log("===== EMAIL NOTIFICATION (no SMTP configured) =====");
        console.log("To: " + (process.env.RESERVATION_TO_EMAIL || "radoo8222@gmail.com"));
        console.log(
          `Subject: Neue Reservierung — ${name} · ${guests} P · ${date} ${time}`
        );
        console.log(emailBody);
        console.log("==================================================");
      }
    } catch (mailErr) {
      console.error("Email send failed:", mailErr);
    }

    return NextResponse.json({ ok: true, id: reservation.id });
  } catch (err) {
    console.error("Reservation POST error:", err);
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "method_not_allowed" },
    { status: 405 }
  );
}
