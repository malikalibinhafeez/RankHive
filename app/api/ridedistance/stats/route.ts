import { NextRequest, NextResponse } from "next/server";
import { readStats } from "@/lib/ridedistance-stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/ridedistance/stats
// Aggregate counts only (total installs, active today, installs by
// version). No personal data exists to expose. If STATS_TOKEN is set in
// Vercel env, callers must pass ?token=... or x-stats-token header.
export async function GET(req: NextRequest) {
  const token = process.env.STATS_TOKEN;
  if (token) {
    const provided =
      req.nextUrl.searchParams.get("token") ||
      req.headers.get("x-stats-token");
    if (provided !== token) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
  }
  try {
    const stats = await readStats();
    return NextResponse.json(
      {
        ...stats,
        note: stats.configured
          ? "Installs counted from first open of v1.2.1+ (existing users count on update)."
          : "Storage not configured yet: add Upstash Redis in Vercel Storage tab, then redeploy.",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json({ error: "stats unavailable" }, { status: 503 });
  }
}
