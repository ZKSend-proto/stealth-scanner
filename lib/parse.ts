export const MEMO_PREFIX = "nt1:";
export function parseMemo(memo: unknown): string | null {
  if (typeof memo !== "string") return null;
  if (!memo.startsWith(MEMO_PREFIX)) return null;
  const body = memo.slice(MEMO_PREFIX.length).trim();
  return body.length >= 32 && body.length <= 64 ? body : null;
}
