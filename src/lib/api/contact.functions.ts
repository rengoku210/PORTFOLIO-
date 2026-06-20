import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";

// Server-side contact handler. Everything in the `.handler` body runs
// server-only, so the Discord webhook URL (read from process.env) is never
// bundled into the client. The form invokes this like an /api/contact POST:
//   await submitContact({ data: { name, email, message } })
//
// This is the TanStack Start equivalent of a server API route — server
// functions are the framework's server primitive (see src/routes/README.md
// and src/lib/api/example.functions.ts). The webhook stays fully server-side.

const ContactInput = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email").max(200),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(2000, "Message is too long (2000 chars max)"),
});

// Discord embed field values are capped at 1024 characters.
const DISCORD_FIELD_LIMIT = 1024;
function clamp(value: string, limit = DISCORD_FIELD_LIMIT) {
  return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
}

// ── Rate limiting ─────────────────────────────────────────────────────────
// Simple in-memory sliding window keyed by client IP. Best-effort: on
// serverless platforms instances may be recycled, but it stops casual abuse
// and rapid double-submits without external infrastructure.
const RATE_LIMIT_MAX = 5; // requests
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // per 10 minutes
const hits = new Map<string, number[]>();

function isRateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  // Opportunistic cleanup so the map can't grow unbounded.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

const LOG = "[api/contact]";
const runtimeLabel = process.env.VERCEL ? "vercel" : "local";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator(ContactInput)
  .handler(async ({ data }) => {
    // API route execution log — confirms the server function ran in production.
    console.info(`${LOG} invoked (runtime=${runtimeLabel}, env=${process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "unknown"})`);

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl) {
      // Most common production failure: the secret was never set in the
      // Vercel dashboard (the local .env file is gitignored and not deployed).
      console.error(
        `${LOG} MISSING ENV VAR: DISCORD_WEBHOOK_URL is undefined at runtime ` +
          `(runtime=${runtimeLabel}, env=${process.env.VERCEL_ENV ?? "unknown"}). ` +
          `Set it in Vercel → Project → Settings → Environment Variables, then redeploy.`,
      );
      throw new Error("Contact form is not configured. Please try again later.");
    }
    if (!/^https:\/\/(discord|discordapp)\.com\/api\/webhooks\//.test(webhookUrl)) {
      console.error(
        `${LOG} DISCORD_WEBHOOK_URL is set but does not look like a Discord webhook URL. ` +
          `Check the value in Vercel env settings.`,
      );
      throw new Error("Contact form is misconfigured. Please try again later.");
    }

    // Server-derived metadata — not trusted from the client.
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    const userAgent = getRequestHeader("user-agent") ?? "unknown";
    const submittedAtMs = new Date().getTime();
    const submittedAt = new Date(submittedAtMs).toISOString();

    if (isRateLimited(ip, submittedAtMs)) {
      console.warn(`${LOG} rate limit hit for ip=${ip}`);
      throw new Error("Too many submissions. Please wait a few minutes and try again.");
    }

    const { name, email, message } = data;

    const payload = {
      username: "Portfolio",
      embeds: [
        {
          title: "New Portfolio Lead",
          color: 0x00cd23,
          fields: [
            { name: "Name", value: clamp(name), inline: true },
            { name: "Email", value: clamp(email), inline: true },
            { name: "Message", value: clamp(message) },
            { name: "Timestamp", value: `<t:${Math.floor(submittedAtMs / 1000)}:F>`, inline: true },
          ],
          footer: { text: clamp(`UA: ${userAgent}`, 2048) },
          timestamp: submittedAt,
        },
      ],
    };

    let res: Response;
    try {
      res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      // Network/DNS/timeout reaching Discord — log full error server-side.
      console.error(`${LOG} WEBHOOK REQUEST FAILED (network error):`, err);
      throw new Error("Couldn't send your message right now. Please try again.");
    }

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(
        `${LOG} WEBHOOK REQUEST FAILED: Discord responded ${res.status} ${res.statusText}. Body: ${body}`,
      );
      throw new Error("Couldn't send your message right now. Please try again.");
    }

    console.info(`${LOG} lead delivered to Discord (status=${res.status})`);
    return { ok: true as const, submittedAt };
  });
