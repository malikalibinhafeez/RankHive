// Anonymous RideDistance install/active counting.
//
// Storage: Upstash Redis over its REST API (the free Vercel Marketplace
// integration). No extra dependency: plain fetch. Configure by adding the
// Upstash Redis integration in Vercel (Storage tab) or setting
// UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (the Vercel KV names
// KV_REST_API_URL + KV_REST_API_TOKEN also work).
//
// Until storage is configured every call is a no-op: the ping endpoint
// still answers 204 so the app never breaks, events are just not counted.
//
// Privacy: only a random anonymous install id (generated in the app),
// app version, event type and date are stored, as set members for
// counting. No name, phone, location or device identifiers.

const redisUrl =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const redisToken =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";

export const statsStorageConfigured = Boolean(redisUrl && redisToken);

async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(redisUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  const data = (await res.json()) as { result?: unknown };
  return data.result;
}

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function recordPing(
  installId: string,
  event: "first_open" | "daily_active",
  version: string
): Promise<boolean> {
  if (!statsStorageConfigured) return false;
  const day = todayUtc();
  if (event === "first_open") {
    await redis(["SADD", "rd:installs", installId]);
    await redis(["SADD", `rd:installs:v:${version}`, installId]);
    await redis(["SADD", "rd:versions", version]);
  }
  await redis(["SADD", `rd:active:${day}`, installId]);
  return true;
}

export async function readStats(): Promise<{
  configured: boolean;
  totalInstalls: number | null;
  activeToday: number | null;
  installsByVersion: Record<string, number>;
}> {
  if (!statsStorageConfigured) {
    return {
      configured: false,
      totalInstalls: null,
      activeToday: null,
      installsByVersion: {},
    };
  }
  const totalInstalls = Number(await redis(["SCARD", "rd:installs"]));
  const activeToday = Number(
    await redis(["SCARD", `rd:active:${todayUtc()}`])
  );
  const versions = (await redis(["SMEMBERS", "rd:versions"])) as string[];
  const installsByVersion: Record<string, number> = {};
  for (const version of versions ?? []) {
    installsByVersion[version] = Number(
      await redis(["SCARD", `rd:installs:v:${version}`])
    );
  }
  return { configured: true, totalInstalls, activeToday, installsByVersion };
}
