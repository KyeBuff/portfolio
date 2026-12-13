---
title: Keeping real-time data fresh on a mostly static site
description: How travelWEST uses Incremental Static Regeneration and a Laravel caching layer to show live disruptions without giving up static-page speed.
topic: Architecture
featured: true
draft: true
---

[Intro: why a journey planner needs both static-page speed and live disruption data, and what broke on the old client-side build.]

## The problem: live data on static pages

[What changes minute to minute, what barely changes at all, and why that split shaped the architecture.]

## Incremental Static Regeneration in practice

[How pages are built ahead of time, then quietly refreshed on a timer, and how you chose each interval.]

```tsx
// app/disruptions/page.tsx — example only, replace with a real snippet
export const revalidate = 60;

export default async function Page() {
  const res = await fetch(`${process.env.API_URL}/disruptions`);
  const disruptions = await res.json();
  return <DisruptionList items={disruptions} />;
}
```

## A Laravel layer between us and every feed

[Why the Next.js app never calls external APIs directly: caching, retries, and one shape of data however the feeds change.]

> **Key takeaway:** [One sentence the reader should remember.]

## What we'd do differently

[Honest trade-offs and what you'd change next time.]
