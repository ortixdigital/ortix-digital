import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { mkdtemp, readFile, rmdir, unlink } from "node:fs/promises";
import { once } from "node:events";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { runInNewContext } from "node:vm";
import ts from "typescript";

// Run against a production build with fake credentials and intercepted outbound requests.
const directory = await mkdtemp(join(tmpdir(), "ortix-capi-"));
const logPath = join(directory, "events.jsonl");
const port = 34921;
const origin = `http://127.0.0.1:${port}`;
const testEventCode = process.env.ORTIX_TEST_META_CODE ?? "TEST12345";
const mockSource = `
import { appendFileSync } from "node:fs";
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const url = String(input instanceof Request ? input.url : input);
  if (url === "https://email.test.invalid/send") {
    const body = JSON.parse(options.body);
    appendFileSync(process.env.ORTIX_TEST_LOG, JSON.stringify({
      type: "email", key: new Headers(options.headers).get("Idempotency-Key")
    }) + "\\n");
    return Response.json({}, { status: body.reply_to === "failed@example.invalid" ? 503 : 200 });
  }
  if (url.startsWith("https://graph.facebook.com/")) {
    const body = JSON.parse(options.body);
    appendFileSync(process.env.ORTIX_TEST_LOG, JSON.stringify({ type: "meta", url, body }) + "\\n");
    return body.data[0].user_data.fbc?.endsWith(".Fail")
      ? Response.json({}, { status: 503 })
      : Response.json({ events_received: 1 });
  }
  return originalFetch(input, options);
};
`;

const server = spawn(process.execPath, [
  "--import", "data:text/javascript;base64," + Buffer.from(mockSource).toString("base64"),
  resolve("node_modules/next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", String(port),
], {
  env: {
    ...process.env,
    SITE_URL: "https://www.ortixdigital.com",
    SITE_INDEXABLE: "true",
    SITE_TRACKING_ENABLED: "true",
    META_PIXEL_ID: "1926140735024385",
    META_CAPI_ACCESS_TOKEN: "mock-token",
    META_CAPI_TEST_EVENT_CODE: testEventCode,
    LEAD_EMAIL_PROVIDER_URL: "https://email.test.invalid/send",
    LEAD_EMAIL_PROVIDER_KEY: "mock-token",
    LEAD_EMAIL_FROM: "test@example.invalid",
    ORTIX_TEST_LOG: logPath,
  },
  stdio: ["ignore", "ignore", "inherit"],
});
const serverExited = once(server, "exit");

async function records() {
  const content = await readFile(logPath, "utf8").catch(error => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  return content.trim().split("\n").filter(Boolean).map(line => JSON.parse(line));
}

async function waitFor(predicate) {
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await predicate()) return;
    await delay(200);
  }
  throw new Error("Timed out waiting for integration test");
}

const example = {
  name: "Test Person", email: "Test@Example.invalid", phone: "+91 9876543210",
  service: "seo", details: "Synthetic enquiry for the integration test.", intent: "audit",
  marketingConsent: true, submissionId: randomUUID(),
};
const acceptedCookie = "ortix-tracking-consent=accept-v3; _fbp=fb.1.1700000000000.12345; _fbc=fb.1.1700000000000.Click123";

async function submit(body, cookie, ip) {
  const response = await fetch(origin + "/api/lead/", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie,
      referer: "https://www.ortixdigital.com/contact/?private=value",
      "user-agent": "Ortix integration test",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}

async function verifyBrowser(eventId) {
  // Run the actual analytics module against a minimal browser tracking stub.
  const source = await readFile("src/lib/analytics.ts", "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  let choice = "accept";
  const window = { location: { pathname: "/contact/" } };
  const stored = new Map();
  runInNewContext(outputText, {
    exports,
    require: () => ({ getTrackingChoice: () => choice }),
    process: { env: { NEXT_PUBLIC_GA_ID: "G-FPS490PQ40" } },
    window,
    sessionStorage: { getItem: key => stored.get(key), setItem: (key, value) => stored.set(key, value) },
  });
  exports.startTracking();
  exports.trackLead("seo", "contact_page", eventId, true);
  exports.trackLead("seo", "contact_page", eventId, true);
  const leads = window.fbq.queue.filter(args => args[0] === "track" && args[1] === "Lead");
  assert.equal(leads.length, 1);
  assert.equal(leads[0][3].eventID, eventId);
  assert.equal(window.fbq.queue.filter(args => args[1] === "PageView").length, 1);
  assert.equal(window.dataLayer.filter(args => args[0] === "event" && args[1] === "generate_lead").length, 1);
  choice = "reject";
  exports.trackLead("seo", "contact_page", randomUUID(), true);
  assert.equal(window.fbq.queue.filter(args => args[1] === "Lead").length, 1);
}

try {
  await waitFor(async () => (await fetch(origin + "/thank-you/").catch(() => null))?.ok);
  assert.equal((await records()).length, 0);

  const first = await submit(example, acceptedCookie, "192.0.2.1");
  assert.equal(first.status, 200);
  assert.equal(first.body.marketingConsent, true);
  await waitFor(async () => (await records()).some(record => record.type === "meta"));
  const again = await submit(example, acceptedCookie, "192.0.2.1");
  assert.equal(again.body.eventId, first.body.eventId);
  const logged = await records();
  assert.equal(logged.filter(record => record.type === "email").length, 1);
  assert.equal(logged.filter(record => record.type === "meta").length, 1);
  const meta = logged.find(record => record.type === "meta");
  const event = meta.body.data[0];
  assert.equal(meta.url, "https://graph.facebook.com/v25.0/1926140735024385/events");
  assert.equal(meta.body.test_event_code, testEventCode || undefined);
  assert.equal(event.event_name, "Lead");
  assert.equal(event.event_id, first.body.eventId);
  await verifyBrowser(event.event_id);
  assert.equal(event.event_source_url, "https://www.ortixdigital.com/contact/");
  assert.equal(event.action_source, "website");
  assert.equal(event.user_data.em[0], createHash("sha256").update("test@example.invalid").digest("hex"));
  assert.equal(event.user_data.ph[0], createHash("sha256").update("919876543210").digest("hex"));
  assert.equal(event.user_data.fbp, "fb.1.1700000000000.12345");
  assert.equal(event.user_data.fbc, "fb.1.1700000000000.Click123");
  assert.ok(!JSON.stringify(meta.body).includes(example.details));

  for (const [index, [consent, cookie]] of [
    [false, acceptedCookie], [true, "ortix-tracking-consent=reject"], [true, "ortix-tracking-consent=accept-v2"],
  ].entries()) {
    const result = await submit({ ...example, submissionId: randomUUID(), marketingConsent: consent }, cookie, `192.0.2.${index + 2}`);
    assert.equal(result.status, 200);
    assert.equal(result.body.marketingConsent, false);
  }
  const failure = await submit({ ...example, submissionId: randomUUID(), email: "failed@example.invalid" }, acceptedCookie, "192.0.2.5");
  assert.equal(failure.status, 503);
  assert.equal(failure.body.eventId, undefined);
  const invalid = await submit({ ...example, submissionId: randomUUID(), email: "invalid" }, acceptedCookie, "192.0.2.6");
  assert.equal(invalid.status, 400);
  await fetch(origin + "/thank-you/");
  await delay(500);
  assert.equal((await records()).filter(record => record.type === "meta").length, 1);
  const metaFailure = await submit(
    { ...example, submissionId: randomUUID() },
    acceptedCookie.replace("Click123", "Fail"),
    "192.0.2.7",
  );
  assert.equal(metaFailure.status, 200);
  assert.ok(metaFailure.body.eventId);
  await waitFor(async () => (await records()).filter(record => record.type === "meta").length === 2);
  console.log("Meta CAPI: consent, successful Lead, hashed matching, retry deduplication, provider rejection, Meta rejection and thank-you refresh verified.");
} finally {
  server.kill();
  await serverExited;
  await unlink(logPath).catch(error => {
    if (error.code !== "ENOENT") throw error;
  });
  await rmdir(directory);
}
