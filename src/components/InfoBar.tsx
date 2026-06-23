'use client';

import { MapPin, Clock, Wine } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

type IconType = typeof MapPin;

interface InfoColumn {
  icon: IconType;
  title: string;
  /** Optional subtitle shown smaller under the title (for address/wines). */
  sub?: string;
  /** Optional schedule rows shown under the title (for hours). */
  schedule?: { day: string; hours: string; closed?: boolean }[];
}

export default function InfoBar() {
  const { t } = useLang();

  const columns: InfoColumn[] = [
    {
      icon: MapPin,
      title: t.infoAddressTitle,
      sub: t.infoAddressSub,
    },
    {
      icon: Clock,
      title: t.infoHoursTitle,
      schedule: [
        { day: t.infoHoursMonday, hours: t.infoHoursMondayStatus, closed: true },
        { day: t.infoHoursTuesdayFriday, hours: t.infoHoursTuesdayFridayHours },
        { day: t.infoHoursSaturday, hours: t.infoHoursSaturdayHours },
        { day: t.infoHoursSunday, hours: t.infoHoursSundayHours },
      ],
    },
    {
      icon: Wine,
      title: t.infoWinesTitle,
      sub: t.infoWinesSub,
    },
  ];

  return (
    <section className="border-y border-aegean/12 bg-white">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6 md:px-10">
        {columns.map(({ icon: Icon, title, sub, schedule }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-aegean/10 text-aegean">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              {schedule ? (
                <>
                  <p className="text-sm font-semibold text-deepsea">{title}</p>
                  <ul className="mt-1 space-y-0.5 text-sm">
                    {schedule.map((row) => (
                      <li
                        key={row.day}
                        className="flex items-baseline justify-between gap-3"
                      >
                        <span
                          className={`font-medium ${
                            row.closed ? "text-clay" : "text-deepsea/85"
                          }`}
                        >
                          {row.day}
                        </span>
                        <span
                          className={`tabular-nums ${
                            row.closed
                              ? "text-clay/85"
                              : "text-deepsea/62"
                          }`}
                        >
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-deepsea">{title}</p>
                  <p className="mt-1 text-sm text-deepsea/62">{sub}</p>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
