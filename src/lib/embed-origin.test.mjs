import assert from "node:assert/strict";
import { test } from "node:test";

import { isAllowedBotRequest, matchesWebsiteDomain } from "./embed-origin.ts";

const makeRequest = (url, headers = {}) => new Request(url, { headers });

test("the saved website and its www alias are allowed", () => {
  assert.equal(matchesWebsiteDomain("https://example.com", "https://www.example.com"), true);
  assert.equal(matchesWebsiteDomain("www.example.com", "https://example.com"), true);
});

test("an unrelated website is blocked even when its name contains the allowed domain", () => {
  const request = makeRequest("https://helix.example/api/public/chat", {
    origin: "https://example.com.attacker.test",
  });
  assert.equal(isAllowedBotRequest("https://example.com", request), false);
});

test("missing origin and referrer are blocked", () => {
  const request = makeRequest("https://helix.example/api/public/chat");
  assert.equal(isAllowedBotRequest("https://example.com", request), false);
});

test("the referrer is used only when the origin header is absent", () => {
  const allowed = makeRequest("https://helix.example/api/public/chat", {
    referer: "https://www.example.com/contact",
  });
  const mismatchedOrigin = makeRequest("https://helix.example/api/public/chat", {
    origin: "https://attacker.test",
    referer: "https://example.com/contact",
  });
  assert.equal(isAllowedBotRequest("https://example.com", allowed), true);
  assert.equal(isAllowedBotRequest("https://example.com", mismatchedOrigin), false);
});

test("same-origin dashboard previews remain allowed", () => {
  const request = makeRequest("https://helix.example/api/public/chat", {
    origin: "https://helix.example",
  });
  assert.equal(isAllowedBotRequest("https://example.com", request), true);
});