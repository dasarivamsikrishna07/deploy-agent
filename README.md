# deploy-agent

A starter AI agent built on [eve](https://eve.dev) and Next.js, deployed on Vercel.

**Live:** https://deploy-agent-beige.vercel.app

## What's here

| Path | Purpose |
|---|---|
| `agent/agent.ts` | Agent definition and model selection |
| `agent/instructions.md` | The agent's identity, tone and response rules |
| `agent/channels/` | Channels the agent can be reached on |
| `app/`, `components/` | Next.js chat UI |

The agent is a starting point: identity and model are configured, and tools, connections and skills get added under `agent/` as the project grows.

## Run locally

```bash
pnpm install
eve dev
```

`eve dev` opens an interactive session for talking to the agent; changes under `agent/` reload live.

## Deploy

```bash
pnpm deploy   # runs `eve deploy` to Vercel
```

## Stack

TypeScript · Next.js · eve · Vercel
