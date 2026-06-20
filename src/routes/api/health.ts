import { createFileRoute } from "@tanstack/react-router";

// GET /api/health — lightweight deployment/diagnostics probe.
//
// Server-route handler (runs only on the server, never in the browser). Use it
// to confirm in production that:
//   - the server function/API layer is deployed and reachable, and
//   - the DISCORD_WEBHOOK_URL secret is actually present at runtime.
//
// SECURITY: this NEVER returns the webhook URL — only a boolean indicating
// whether it is configured. The secret stays server-side.
export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: () => {
        const webhookConfigured = Boolean(process.env.DISCORD_WEBHOOK_URL);
        const body = {
          status: "ok",
          webhookConfigured,
          runtime: process.env.VERCEL ? "vercel" : "local",
          environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "unknown",
          timestamp: new Date().toISOString(),
        };
        console.info(`[api/health] probe — webhookConfigured=${webhookConfigured}`);
        return new Response(JSON.stringify(body), {
          status: 200,
          headers: {
            "content-type": "application/json",
            "cache-control": "no-store",
          },
        });
      },
    },
  },
});
