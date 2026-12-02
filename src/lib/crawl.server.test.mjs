import assert from "node:assert/strict";
import { test } from "node:test";

import { buildChunkRows, crawlSite, chunkText } from "./crawl.server.ts";

test("uses the full-site crawl to find all pages and deduplicate www aliases", async () => {
  const urls = [
    "https://www.example.test/",
    "https://example.test/",
    "https://www.example.test/about",
    "https://www.example.test/services",
    "https://www.example.test/contact",
    "https://www.example.test/projects",
  ];
  const expectedUrls = [
    "https://example.test",
    "https://example.test/about",
    "https://example.test/services",
    "https://example.test/contact",
    "https://example.test/projects",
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

    if (requestUrl.endsWith("/crawl")) {
      const body = JSON.parse(String(init?.body));
      return new Response(
        JSON.stringify({
          success: true,
          status: "completed",
          total: urls.length,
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
    assert.equal(pages.length, 5);
    assert.deepEqual(pages.map((page) => page.url), expectedUrls);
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