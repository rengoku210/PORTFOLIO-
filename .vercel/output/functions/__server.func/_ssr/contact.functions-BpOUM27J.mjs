import { T as TSS_SERVER_FUNCTION, a as createServerFn, g as getRequestIP, b as getRequestHeader } from "./server-Dsk-e9Vk.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const ContactInput = objectType({
  name: stringType().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: stringType().trim().min(1, "Email is required").email("Enter a valid email").max(200),
  message: stringType().trim().min(1, "Message is required").max(2e3, "Message is too long (2000 chars max)")
});
const DISCORD_FIELD_LIMIT = 1024;
function clamp(value, limit = DISCORD_FIELD_LIMIT) {
  return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
}
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1e3;
const hits = /* @__PURE__ */ new Map();
function isRateLimited(key, now) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5e3) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}
const LOG = "[api/contact]";
const runtimeLabel = process.env.VERCEL ? "vercel" : "local";
const submitContact_createServerFn_handler = createServerRpc({
  id: "f89a2e5e681e9af767c0434e24c12a718b0b01fca0227036608f98c4b9390f88",
  name: "submitContact",
  filename: "src/lib/api/contact.functions.ts"
}, (opts) => submitContact.__executeServer(opts));
const submitContact = createServerFn({
  method: "POST"
}).inputValidator(ContactInput).handler(submitContact_createServerFn_handler, async ({
  data
}) => {
  console.info(`${LOG} invoked (runtime=${runtimeLabel}, env=${process.env.VERCEL_ENV ?? "production" ?? "unknown"})`);
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error(`${LOG} MISSING ENV VAR: DISCORD_WEBHOOK_URL is undefined at runtime (runtime=${runtimeLabel}, env=${process.env.VERCEL_ENV ?? "unknown"}). Set it in Vercel → Project → Settings → Environment Variables, then redeploy.`);
    throw new Error("Contact form is not configured. Please try again later.");
  }
  if (!/^https:\/\/(discord|discordapp)\.com\/api\/webhooks\//.test(webhookUrl)) {
    console.error(`${LOG} DISCORD_WEBHOOK_URL is set but does not look like a Discord webhook URL. Check the value in Vercel env settings.`);
    throw new Error("Contact form is misconfigured. Please try again later.");
  }
  const ip = getRequestIP({
    xForwardedFor: true
  }) ?? "unknown";
  const userAgent = getRequestHeader("user-agent") ?? "unknown";
  const submittedAtMs = (/* @__PURE__ */ new Date()).getTime();
  const submittedAt = new Date(submittedAtMs).toISOString();
  if (isRateLimited(ip, submittedAtMs)) {
    console.warn(`${LOG} rate limit hit for ip=${ip}`);
    throw new Error("Too many submissions. Please wait a few minutes and try again.");
  }
  const {
    name,
    email,
    message
  } = data;
  const payload = {
    username: "Portfolio",
    embeds: [{
      title: "New Portfolio Lead",
      color: 52515,
      fields: [{
        name: "Name",
        value: clamp(name),
        inline: true
      }, {
        name: "Email",
        value: clamp(email),
        inline: true
      }, {
        name: "Message",
        value: clamp(message)
      }, {
        name: "Timestamp",
        value: `<t:${Math.floor(submittedAtMs / 1e3)}:F>`,
        inline: true
      }],
      footer: {
        text: clamp(`UA: ${userAgent}`, 2048)
      },
      timestamp: submittedAt
    }]
  };
  let res;
  try {
    res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error(`${LOG} WEBHOOK REQUEST FAILED (network error):`, err);
    throw new Error("Couldn't send your message right now. Please try again.");
  }
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`${LOG} WEBHOOK REQUEST FAILED: Discord responded ${res.status} ${res.statusText}. Body: ${body}`);
    throw new Error("Couldn't send your message right now. Please try again.");
  }
  console.info(`${LOG} lead delivered to Discord (status=${res.status})`);
  return {
    ok: true,
    submittedAt
  };
});
export {
  submitContact_createServerFn_handler
};
