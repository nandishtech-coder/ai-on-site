import assert from "node:assert/strict";
import { test } from "node:test";

import { buildChunkRows, crawlSite, chunkText } from "./crawl.server.ts";

test("maps and reads more than two pages using the linked reader credentials", async () => {
  const urls = [
    "https://example.test/",
    "https://example.test/about",
    "https://example.test/services",
    "https://example.test/contact",
  ];
  const oldFetch = globalThis.fetch;
  const oldConnectionKey = process.env["FIRECRAWL_API_KEY"];
  const oldLovableKey = process.env["LOVABLE_API_KEY"];
  process.env["FIRECRAWL_API_KEY"] = "test-connection-key";
  process.env["LOVABLE_API_KEY"] = "test-lovable-key";

  globalThis.fetch = async (input, init) => {
    const requestUrl = String(input);
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("Authorization"), "Bearer test-lovable-key");
    assert.equal(headers.get("X-Connection-Api-Key"), "test-connection-key");

    if (requestUrl.endsWith("/map")) {
      return new Response(JSON.stringify({ success: true, links: urls.map((url) => ({ url })) }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (requestUrl.endsWith("/batch/scrape")) {
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body.urls, urls);
      return new Response(JSON.stringify({ success: true, id: "batch-1", status: "processing" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (requestUrl.endsWith("/batch/scrape/batch-1")) {
      return new Response(
        JSON.stringify({
          success: true,
          status: "completed",
          data: urls.map((url, index) => ({
            markdown: `Page ${index + 1} contains enough readable website content for training and search.`,
            metadata: { sourceURL: url, title: `Page ${index + 1}`, statusCode: 200 },
          })),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    throw new Error(`Unexpected reader request: ${requestUrl}`);
  };

  try {
    const pages = await crawlSite("https://example.test/", 20);
    assert.equal(pages.length, 4);
    assert.deepEqual(pages.map((page) => page.url), urls.map((url) => url.replace(/\/$/, "")));
  } finally {
    globalThis.fetch = oldFetch;
    if (oldConnectionKey === undefined) delete process.env["FIRECRAWL_API_KEY"];
    else process.env["FIRECRAWL_API_KEY"] = oldConnectionKey;
    if (oldLovableKey === undefined) delete process.env["LOVABLE_API_KEY"];
    else process.env["LOVABLE_API_KEY"] = oldLovableKey;
  }
});

test("keeps all generated chunks instead of truncating large sites", async () => {
  const text = Array.from({ length: 432_400 }, (_, index) => `word${index}`).join(" ");
  const chunks = chunkText(text);
  assert.ok(chunks.length > 1200);

  const rows = await buildChunkRows(
    "bot-id",
    [{ url: "https://example.test/large", title: "Large page", text }],
    chunks.map((content) => ({ content, embedding: "[]" })),
  );

  assert.equal(rows.length, chunks.length);
});