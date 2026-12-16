# Ask Vamsi

A public AI agent that answers recruiters' and engineers' questions about [Vamsi Krishna Dasari](https://dasarivamsikrishna07.github.io/): his experience, projects and skills.

**Live:** https://deploy-agent-vamsi-a545.vercel.app

Built with [eve](https://eve.dev) and Next.js, deployed on Vercel, running on Google Gemini Flash-Lite.

## Design

It's a public, anonymous agent, so it is deliberately narrow:

| Concern | How it's handled |
|---|---|
| Grounding | Answers only from a reviewed profile (`agent/instructions.md`) and lookup tools over public data (`lib/profile.ts`). Says "I don't know" instead of guessing. |
| Scope | Declines anything that isn't about Vamsi, so it can't be used as a free general chatbot. |
| Attack surface | `defaultTools: false`: no shell, file system or web access. Only three read-only tools. |
| Abuse and cost | Per-visitor rate limits keyed on a salted IP hash (`agent/channels/eve.ts`), per-session token caps, and text-only input capped at 600 characters. |

## Layout

| Path | Purpose |
|---|---|
| `agent/agent.ts` | Model, disabled default tools, session limits |
| `agent/instructions.md` | Identity, scope, accuracy rules and profile facts |
| `agent/tools/` | `list_projects`, `get_project`, `get_contact` |
| `agent/channels/eve.ts` | Public visitor auth and rate limiting |
| `lib/profile.ts` | Public project and contact data the tools serve |
| `app/` | Chat UI, styled to match the portfolio |

## Run locally

```bash
pnpm install
# Free key from https://aistudio.google.com/apikey
echo "GOOGLE_GENERATIVE_AI_API_KEY=..." >> .env.local
pnpm dev:eve
```

Optional: `GEMINI_MODEL` overrides the model id (default `gemini-flash-lite-latest`).

## Stack

TypeScript · eve · Next.js · Gemini · Vercel
