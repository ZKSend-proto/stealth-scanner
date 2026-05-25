import { Connection, PublicKey } from "@solana/web3.js";
import { Redis } from "@upstash/redis";
import { parseMemo } from "../lib/parse.js";

export const config = { runtime: "edge" };
const MEMO_PROGRAM = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr");

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});
const conn = new Connection(process.env.SOLANA_RPC_URL || "https://solana-rpc.publicnode.com", "confirmed");

export default async function handler(): Promise<Response> {
  const lastSig = (await redis.get<string>("lastSig")) ?? undefined;
  const sigs = await conn.getSignaturesForAddress(MEMO_PROGRAM, { limit: 200, until: lastSig });
  let found = 0;
  for (const s of sigs.reverse()) {
    try {
      const tx = await conn.getParsedTransaction(s.signature, { maxSupportedTransactionVersion: 0, commitment: "confirmed" });
      if (!tx || tx.meta?.err) continue;
      for (const ix of tx.transaction.message.instructions) {
        const memo = typeof (ix as any).parsed === "string" ? (ix as any).parsed : null;
        const eph = parseMemo(memo);
        if (!eph) continue;
        await redis.zadd("memos", { score: s.slot ?? 0, member: JSON.stringify({ signature: s.signature, slot: s.slot, ephPubB58: eph, blockTimeMs: s.blockTime ? s.blockTime * 1000 : null }) });
        found++;
      }
    } catch {}
  }
  if (sigs.length > 0) await redis.set("lastSig", sigs[sigs.length - 1].signature);
  return new Response(JSON.stringify({ scanned: sigs.length, indexed: found }));
}
