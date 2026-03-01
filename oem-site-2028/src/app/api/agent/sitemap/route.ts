import { NextResponse } from 'next/server'

export async function GET() {
  const sitemap = {
    metadata: { deterministic: true },
    routes: [
      {
        path: '/',
        intent: 'browse',
        description: 'Homepage with featured products.',
      },
      {
        path: '/products',
        intent: 'browse',
        description: 'Full product catalogue listing.',
      },
      {
        path: '/products/:slug',
        intent: 'read',
        description: 'Individual product detail page with specs and JSON-LD.',
      },
    ],
    agentEndpoints: [
      {
        path: '/api/agent/entities',
        method: 'GET',
        intent: 'browse',
        description: 'Deterministic list of all catalogue entities.',
      },
      {
        path: '/api/agent/entity/:id',
        method: 'GET',
        intent: 'read',
        description: 'Full entity details by URN.',
      },
      {
        path: '/api/agent/search',
        method: 'POST',
        intent: 'search',
        description: 'Hybrid search across the catalogue.',
      },
      {
        path: '/api/agent/graph',
        method: 'GET',
        intent: 'explore',
        description: 'Entity relationship graph.',
      },
    ],
  }

  return NextResponse.json(sitemap)
}
