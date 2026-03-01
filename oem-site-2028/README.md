# Industrial OEM Site 2028 (Agent-First Web Prototype)

## How to run

1. Clone repo, install deps: `pnpm install`
2. Copy env: `cp .env.example .env`
3. Init DB: `pnpm db:push` && `pnpm db:seed`
4. Dev server: `pnpm dev`
5. Build for Prod: `pnpm build && pnpm start`

## Pipeline Ingestion

Run the recreation pipeline to simulate ingesting public data:

```bash
pnpm ingest
```

This updates `blueprint.json` with external schema-compliant data.

## Agent API Examples

Retrieve all entities deterministically:

```bash
curl -H "Accept: application/json" http://localhost:3000/api/agent/entities
```

Fetch full typed entity:

```bash
curl http://localhost:3000/api/agent/entity/urn:oem:product:excavator-x1
```

Search:

```bash
curl -X POST http://localhost:3000/api/agent/search \
  -d '{"query":"excavator"}' \
  -H "Content-Type: application/json"
```

Get sitemap:

```bash
curl http://localhost:3000/api/agent/sitemap
```

Get entity graph:

```bash
curl http://localhost:3000/api/agent/graph
```

## Demo Script (45m)

**Part 1: Human UI (15m)** — Show responsive Next.js dark-mode site, smooth routing, products.

**Part 2: Data Pipeline (15m)** — Run `pnpm ingest`, observe `blueprint.json` generation.

**Part 3: AI Interfaces (15m)** — Open the Chat Panel.
- Type "change theme to dark" to see command parsing.
- Ask to "compare X1 and D9".
- Click Feedback thumbs up.
- Query the curl endpoints directly to demonstrate deterministic agent discoverability layer.

## Enterprise Hardening Next Steps

- [ ] **Authentication/Authorization:** Protect admin/pipeline routes via NextAuth.js or Clerk.
- [ ] **WAF & Security:** Implement Cloudflare WAF or AWS Shield for DDoS mitigation and advanced rate limiting on agent endpoints.
- [ ] **Vector Search:** Swap SQLite LIKE search with a managed Pinecone, Qdrant, or pgvector implementation.
- [ ] **Caching & CDN:** Implement Redis caching on the `/api/agent/*` layer and stable ETag responses.
- [ ] **Multi-region Edge Deploy:** Move API routes to edge execution for low-latency agent calls globally.
- [ ] **Robust LLM Parsing:** Connect the Chat Panel's mock endpoints to an actual `LangChain` wrapper using the `GEMINI_API_KEY`.
