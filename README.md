# GROKROUTER

**Compute-cost arbitrage for AI workloads.**

Route every task to the optimal model by cost, latency, privacy, and energy.  
One decision layer. Multiple backends.

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)
[![Languages](https://img.shields.io/badge/languages-8-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

## Why it exists

Inference prices move. Model quality differs. Privacy requirements vary.  
GROKROUTER scores available routes and returns the best match for the current priority.

## Live demo features

- Task input with five priority modes
- Instant model recommendation
- Cost / latency / privacy / energy breakdown
- Clean, high-density interface

## Multi-language stack

| Language   | File                        | Role                          |
|------------|-----------------------------|-------------------------------|
| JavaScript | `app/page.js`               | Interactive router UI         |
| TypeScript | `examples/types.ts`         | Route type definitions        |
| Python     | `backend/scorer.py`         | Scoring engine                |
| Go         | `examples/router.go`        | Concurrent route evaluator    |
| Rust       | `examples/scorer.rs`        | Low-level score calculation   |
| SQL        | `sql/schema.sql`            | Decision log schema           |
| Ruby       | `examples/hash.rb`          | Request fingerprinting        |
| Shell      | `examples/health.sh`        | Simple health check           |

## Quick start

```bash
npm install
npm run build
```

Deploy the `app/` directory to Vercel (Next.js preset).

## Architecture

```
Task → Priority weights → Score all routes → Return best
         ↓
   Cost · Latency · Privacy · Energy
```

## Status

Working prototype. Ready for Vercel AI Gateway or Grok API price feeds.

---

Built for teams that treat AI compute as a market.
