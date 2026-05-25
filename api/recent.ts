import { Redis } from "@upstash/redis";
export const config = { runtime: "edge" };
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});
export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const since = parseInt(url.searchParams.get("since") || "0", 10);
  const limit = Math.min(parseInt(url.searchParams.get("limit") || "200", 10), 500);
  const raw = await redis.zrange<string[]>("memos", since, "+inf", { byScore: true });
  const items = raw.slice(-limit).map((s) => JSON.parse(s));
  return new Response(JSON.stringify({ memos: items }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=10" },
  });
}
