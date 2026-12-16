import { google } from "@ai-sdk/google";
import { defaultSettingsMiddleware, wrapLanguageModel } from "ai";
import { defineAgent } from "eve";

// Model: Google Gemini called directly on the free tier (no card needed).
// Needs GOOGLE_GENERATIVE_AI_API_KEY in the Vercel project environment.
// GEMINI_MODEL overrides the model id; the default "-latest" alias follows Google's current
// Flash-Lite model, which has the most generous free-tier daily quota.
const MODEL_ID = process.env.GEMINI_MODEL ?? "gemini-flash-lite-latest";

// Low temperature: this agent repeats facts, it shouldn't improvise them.
const model = wrapLanguageModel({
  model: google(MODEL_ID),
  middleware: defaultSettingsMiddleware({ settings: { temperature: 0.2 } }),
});

// Public, anonymous agent: keep it cheap and narrow.
// - defaultTools: false removes bash, file and web tools, so visitors can't run code or browse
//   on this account. Only the authored tools in agent/tools/ remain.
// - limits cap what one chat session can use. Per-visitor request limits live in
//   agent/channels/eve.ts.
export default defineAgent({
  model,
  modelContextWindowTokens: 1_000_000,
  defaultTools: false,
  limits: {
    maxInputTokensPerSession: 120_000,
    maxOutputTokensPerSession: 8_000,
    sessionTimeoutMs: 6 * 60 * 60 * 1_000,
  },
});
