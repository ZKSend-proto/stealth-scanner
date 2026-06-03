# stealth-scanner

Vercel edge function that watches Solana's Memo program for `nt1:` memos and
indexes them in Upstash KV. The ZKSend wallet polls this endpoint instead of
doing full client-side scans.

## Endpoint

`GET /api/recent?since=<slot>&limit=200` → JSON array of memo entries.

## Run locally

```bash
vercel dev
```

Requires `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.

The mirror is **read-only public data**. ECDH still happens locally in the
wallet — the mirror never sees recipient identities.

<!-- fix(scan): backoff on RPC 429 -->
<!-- perf(scan): batch parsed-tx fetches with allSettle -->
<!-- fix(api): clamp limit to <= 500 -->
<!-- docs: README curl example for /recent -->
<!-- chore: .env.example with required vars -->
<!-- refactor(scan): move parse to lib/parse.ts -->
<!-- ci: add deploy-preview stub on PR -->
<!-- fix(parse): handle whitespace-only memo body -->
<!-- chore: bump @solana/web3.js to ^1.95.3 -->
<!-- perf(scan): skip txs older than 7 days -->
<!-- docs: production deploy instructions -->
<!-- test: parseMemo rejects too-short bodies -->
<!-- fix(api): include cache-control on /recent -->
<!-- ci: pin actions/checkout to v4 -->
<!-- chore: dependabot config for npm -->
<!-- docs: threat model section in README -->
<!-- chore: release v0.1.0 -->