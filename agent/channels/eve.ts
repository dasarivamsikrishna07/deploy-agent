import { type AuthFn, ForbiddenError, vercelOidc } from "eve/channels/auth";
import { eveChannel } from "eve/channels/eve";

// Ask Vamsi is a public portfolio agent: anyone can chat without signing in.
// Each visitor is identified by a hash of their IP (the raw IP is never stored or sent to
// the model), and every request that can start model work is rate limited per visitor.
// Reads (streams, session fetches) are not counted.
//
// The limiter is in memory, so it is per server instance. It stops casual abuse; the
// per-session token and cost caps in agent/agent.ts bound the rest.

const WINDOWS = [
  { ms: 10 * 60 * 1000, max: 15 }, // short burst: 15 messages per 10 minutes
  { ms: 24 * 60 * 60 * 1000, max: 60 }, // daily: 60 messages per day
] as const;

const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return request.headers.get("x-real-ip") ?? forwarded ?? "unknown";
}

async function visitorId(ip: string): Promise<string> {
  const salt = process.env.VISITOR_SALT ?? "ask-vamsi";
  const bytes = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

function takeToken(id: string, now: number): boolean {
  const longest = WINDOWS[WINDOWS.length - 1].ms;
  const recent = (hits.get(id) ?? []).filter((t) => now - t < longest);
  for (const { ms, max } of WINDOWS) {
    if (recent.filter((t) => now - t < ms).length >= max) {
      hits.set(id, recent);
      return false;
    }
  }
  recent.push(now);
  hits.set(id, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= longest)) hits.delete(key);
    }
  }
  return true;
}

// Only requests that send a message (create a session or continue one) can start model work.
// Cancel, reset and other control routes are not counted.
const MESSAGE_ROUTE = /\/eve\/v1\/session(?:\/[^/]+)?\/?$/;

// eve can run the auth walk more than once for the same request; count each request once.
const counted = new WeakSet<Request>();
const decided = new WeakMap<Request, boolean>();

function allowRequest(request: Request, id: string): boolean {
  if (request.method !== "POST" || !MESSAGE_ROUTE.test(new URL(request.url).pathname)) return true;
  if (counted.has(request)) return decided.get(request) ?? true;
  const ok = takeToken(id, Date.now());
  counted.add(request);
  decided.set(request, ok);
  return ok;
}

const publicVisitor: AuthFn<Request> = async (request) => {
  const id = await visitorId(clientIp(request));
  if (!allowRequest(request, id)) {
    throw new ForbiddenError({
      code: "rate_limited",
      message:
        "You've reached the message limit for now. Please try again later, or email Vamsi at dasarivamsikrishna07@gmail.com.",
    });
  }
  return {
    attributes: {},
    authenticator: "public-visitor",
    principalId: `visitor:${id}`,
    principalType: "user",
  };
};

export default eveChannel({
  // vercelOidc() first so eve's own runtime callbacks and the eve CLI keep working.
  auth: [vercelOidc(), publicVisitor],
});
