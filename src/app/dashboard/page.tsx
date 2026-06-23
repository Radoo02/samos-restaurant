'use client';

import { useEffect, useState, useCallback } from "react";
import { Calendar, Phone, Mail, Users, Clock, MapPin, LogOut, RefreshCw, Check, X, AlertCircle } from "lucide-react";

interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  zone: string;
  guests: number;
  duration: number;
  date: string;
  time: string;
  notes: string | null;
  status: string;
  lang: string;
  createdAt: string;
}

const STATUS_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: "Wartend", color: "#b85f35", bg: "rgba(184, 95, 53, 0.12)" },
  confirmed: { label: "Bestätigt", color: "#2a7a3e", bg: "rgba(42, 122, 62, 0.12)" },
  cancelled: { label: "Storniert", color: "#9a3b3b", bg: "rgba(154, 59, 59, 0.12)" },
};

const ZONE_LABELS: Record<string, string> = {
  restaurant: "Restaurant",
  terrace: "Terrasse",
};

const DURATION_LABELS: Record<number, string> = {
  60: "60 Min",
  120: "2 Std",
  180: "3 Std",
};

export default function DashboardPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  // Restore session from sessionStorage
  useEffect(() => {
    const stored = sessionStorage.getItem("samos-dashboard-pw");
    if (stored) {
      setPassword(stored);
      setAuthed(true);
    }
  }, []);

  const fetchReservations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (filterDate) params.set("date", filterDate);
      if (filterStatus) params.set("status", filterStatus);
      const url = `/api/dashboard${params.toString() ? `?${params}` : ""}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${password}` },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (res.status === 401) {
          setAuthed(false);
          sessionStorage.removeItem("samos-dashboard-pw");
          setError("Session abgelaufen — bitte erneut anmelden.");
        } else {
          setError(data.error || "Unbekannter Fehler.");
        }
        return;
      }
      setReservations(data.reservations);
    } catch {
      setError("Netzwerkfehler.");
    } finally {
      setLoading(false);
    }
  }, [password, filterDate, filterStatus]);

  useEffect(() => {
    if (authed) fetchReservations();
  }, [authed, fetchReservations]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Bitte Passwort eingeben.");
      return;
    }
    setError("");
    setAuthed(true);
    sessionStorage.setItem("samos-dashboard-pw", password);
  };

  const handleLogout = () => {
    setAuthed(false);
    setPassword("");
    sessionStorage.removeItem("samos-dashboard-pw");
    setReservations([]);
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/dashboard", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError("Update fehlgeschlagen.");
        return;
      }
      // Update local state
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    } catch {
      setError("Netzwerkfehler beim Update.");
    }
  };

  // Group reservations by date
  const grouped = reservations.reduce<Record<string, Reservation[]>>((acc, r) => {
    if (!acc[r.date]) acc[r.date] = [];
    acc[r.date].push(r);
    return acc;
  }, {});
  const sortedDates = Object.keys(grouped).sort();

  const formatDate = (iso: string) => {
    const d = new Date(`${iso}T00:00:00`);
    return d.toLocaleDateString("de-AT", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // --- Login screen ---
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-deepsea px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-aegean/10 text-aegean">
              <Calendar className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-semibold text-deepsea">
              Samos Dashboard
            </h1>
            <p className="mt-2 text-sm text-deepsea/60">
              Reservierungs-Verwaltung · Passwort erforderlich
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-deepsea">Passwort</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                className="mt-1 h-12 w-full rounded-md border border-deepsea/15 px-4 text-sm outline-none focus:border-aegean"
              />
            </label>
            {error && (
              <p className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="h-4 w-4" />
                {error}
              </p>
            )}
            <button
              type="submit"
              className="h-12 w-full rounded-full bg-aegean text-sm font-semibold text-white transition-colors hover:bg-deepsea"
            >
              Anmelden
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-deepsea/45">
            Standard-Passwort: <code className="rounded bg-salt px-1.5 py-0.5 font-mono">samos2026</code>
            <br />
            (In Produktion: <code className="font-mono">DASHBOARD_PASSWORD</code> env var setzen)
          </p>
          <div className="mt-6 border-t border-deepsea/8 pt-4 text-center">
            <a
              href="/"
              className="text-xs font-semibold text-aegean hover:underline"
            >
              ← Zurück zur Website
            </a>
          </div>
        </div>
      </div>
    );
  }

  // --- Dashboard ---
  return (
    <div className="min-h-screen bg-salt">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-aegean/12 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-semibold text-deepsea">
              Samos · Reservierungen
            </h1>
            <p className="text-xs text-deepsea/55">
              {reservations.length} Reservierung{reservations.length === 1 ? "" : "en"} geladen
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchReservations}
              disabled={loading}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-aegean/20 px-4 text-sm font-semibold text-aegean transition-colors hover:bg-aegean hover:text-white disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Aktualisieren</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-deepsea px-4 text-sm font-semibold text-white transition-colors hover:bg-aegean"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Abmelden</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 pb-4 sm:px-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-deepsea">
            <Calendar className="h-4 w-4 text-aegean" />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="h-10 rounded-md border border-deepsea/15 px-3 text-sm font-normal outline-none focus:border-aegean"
            />
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-10 rounded-md border border-deepsea/15 px-3 text-sm font-semibold text-deepsea outline-none focus:border-aegean"
          >
            <option value="">Alle Status</option>
            <option value="pending">Wartend</option>
            <option value="confirmed">Bestätigt</option>
            <option value="cancelled">Storniert</option>
          </select>
          {(filterDate || filterStatus) && (
            <button
              type="button"
              onClick={() => {
                setFilterDate("");
                setFilterStatus("");
              }}
              className="text-sm font-semibold text-aegean hover:underline"
            >
              Filter löschen
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {loading && reservations.length === 0 ? (
          <p className="text-center text-sm text-deepsea/55">Lade Reservierungen…</p>
        ) : reservations.length === 0 ? (
          <div className="rounded-lg border border-dashed border-deepsea/15 bg-white p-12 text-center">
            <Calendar className="mx-auto mb-3 h-10 w-10 text-deepsea/30" />
            <p className="text-sm font-semibold text-deepsea">Keine Reservierungen</p>
            <p className="mt-1 text-xs text-deepsea/55">
              {filterDate || filterStatus
                ? "Keine Reservierungen für die aktuellen Filter."
                : "Es wurden noch keine Reservierungen über das Formular gesendet."}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {sortedDates.map((date) => (
              <div key={date}>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-clay">
                  {formatDate(date)}
                </h2>
                <div className="grid gap-3">
                  {grouped[date]
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map((r) => {
                      const status = STATUS_LABELS[r.status] || STATUS_LABELS.pending;
                      return (
                        <article
                          key={r.id}
                          className="rounded-lg border border-aegean/10 bg-white p-4 shadow-sm sm:p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              {/* Top row: time + status */}
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-aegean/10 px-2.5 py-1 text-sm font-bold text-aegean">
                                  <Clock className="h-3.5 w-3.5" />
                                  {r.time}
                                </span>
                                <span
                                  className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
                                  style={{ color: status.color, background: status.bg }}
                                >
                                  {status.label}
                                </span>
                                <span className="text-xs text-deepsea/45">
                                  · {r.lang.toUpperCase()}
                                </span>
                              </div>

                              {/* Name + guests + zone + duration */}
                              <h3 className="text-lg font-semibold text-deepsea">
                                {r.name}
                              </h3>
                              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-deepsea/68">
                                <span className="inline-flex items-center gap-1.5">
                                  <Users className="h-4 w-4 text-clay" />
                                  {r.guests} Personen
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-4 w-4 text-clay" />
                                  {ZONE_LABELS[r.zone] || r.zone}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="h-4 w-4 text-clay" />
                                  {DURATION_LABELS[r.duration] || `${r.duration} Min`}
                                </span>
                              </div>

                              {/* Contact */}
                              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                                <a
                                  href={`tel:${r.phone}`}
                                  className="inline-flex items-center gap-1.5 text-deepsea hover:text-aegean"
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                  {r.phone}
                                </a>
                                {r.email && (
                                  <a
                                    href={`mailto:${r.email}`}
                                    className="inline-flex items-center gap-1.5 text-deepsea hover:text-aegean"
                                  >
                                    <Mail className="h-3.5 w-3.5" />
                                    {r.email}
                                  </a>
                                )}
                              </div>

                              {/* Notes */}
                              {r.notes && (
                                <p className="mt-2 rounded-md bg-salt px-3 py-2 text-xs text-deepsea/68">
                                  <strong className="font-semibold">Notizen:</strong> {r.notes}
                                </p>
                              )}
                            </div>

                            {/* Action buttons */}
                            <div className="flex shrink-0 flex-col gap-2">
                              {r.status !== "confirmed" && (
                                <button
                                  type="button"
                                  onClick={() => updateStatus(r.id, "confirmed")}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-green-700"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  Bestätigen
                                </button>
                              )}
                              {r.status !== "cancelled" && (
                                <button
                                  type="button"
                                  onClick={() => updateStatus(r.id, "cancelled")}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  Stornieren
                                </button>
                              )}
                              {r.status !== "pending" && (
                                <button
                                  type="button"
                                  onClick={() => updateStatus(r.id, "pending")}
                                  className="text-xs font-semibold text-deepsea/50 hover:underline"
                                >
                                  ← Zurück auf Wartend
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="mt-3 border-t border-deepsea/5 pt-2 text-[10px] text-deepsea/40">
                            Eingegangen:{" "}
                            {new Date(r.createdAt).toLocaleString("de-AT")} · ID:{" "}
                            <code className="font-mono">{r.id.slice(-8)}</code>
                          </p>
                        </article>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
