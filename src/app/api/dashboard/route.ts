import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Dashboard auth — set DASHBOARD_PASSWORD in .env to override the default.
// This is intentionally simple: it's a single-user admin view, not a
// multi-tenant auth system.
const DEFAULT_PASSWORD = "samos2026";
function getExpectedPassword() {
  return process.env.DASHBOARD_PASSWORD || DEFAULT_PASSWORD;
}

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    // Header format: "Bearer <password>"
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();

    if (!token || token !== getExpectedPassword()) {
      return NextResponse.json(
        { ok: false, error: "unauthorized" },
        { status: 401 }
      );
    }

    // Optional filters: ?date=YYYY-MM-DD &status=pending|confirmed|cancelled
    const url = new URL(req.url);
    const dateFilter = url.searchParams.get("date");
    const statusFilter = url.searchParams.get("status");

    const where: { date?: string; status?: string } = {};
    if (dateFilter && /^\d{4}-\d{2}-\d{2}$/.test(dateFilter)) {
      where.date = dateFilter;
    }
    if (
      statusFilter &&
      ["pending", "confirmed", "cancelled"].includes(statusFilter)
    ) {
      where.status = statusFilter;
    }

    const reservations = await db.reservation.findMany({
      where,
      orderBy: [{ date: "asc" }, { time: "asc" }],
      take: 500,
    });

    return NextResponse.json({ ok: true, reservations });
  } catch (err) {
    console.error("Dashboard GET error:", err);
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500 }
    );
  }
}

// Update reservation status
export async function PATCH(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!token || token !== getExpectedPassword()) {
      return NextResponse.json(
        { ok: false, error: "unauthorized" },
        { status: 401 }
      );
    }

    const body = (await req.json()) as {
      id?: string;
      status?: string;
    };
    if (!body.id || !body.status) {
      return NextResponse.json(
        { ok: false, error: "missing_fields" },
        { status: 400 }
      );
    }
    if (!["pending", "confirmed", "cancelled"].includes(body.status)) {
      return NextResponse.json(
        { ok: false, error: "invalid_status" },
        { status: 400 }
      );
    }

    const updated = await db.reservation.update({
      where: { id: body.id },
      data: { status: body.status },
    });
    return NextResponse.json({ ok: true, reservation: updated });
  } catch (err) {
    console.error("Dashboard PATCH error:", err);
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500 }
    );
  }
}
