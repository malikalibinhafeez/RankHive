import { NextRequest, NextResponse } from "next/server";
import { recordPing } from "@/lib/ridedistance-stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/ridedistance/ping
// Body: { installId: "<random uuid>", event: "first_open"|"daily_active",
//         version: "1.2.1" }
// Anonymous counting only. Always answers 204 for valid payloads, even
// when storage is not configured yet, so the app never breaks.
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VERSION_RE = /^\d+\.\d+\.\d+$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  const { installId, event, version } = (body ?? {}) as Record<
    string,
    unknown
  >;
  if (
    typeof installId !== "string" ||
    !UUID_RE.test(installId) ||
    (event !== "first_open" && event !== "daily_active") ||
    typeof version !== "string" ||
    !VERSION_RE.test(version)
  ) {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }
  try {
    await recordPing(installId, event, version);
  } catch {
    // Counting must never surface an error to the rider's app.
  }
  return new NextResponse(null, { status: 204 });
}
