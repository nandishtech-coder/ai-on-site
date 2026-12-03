import assert from "node:assert/strict";
import { test } from "node:test";

import { LeadContactSchema, shouldPromptForLead } from "./lead-capture.ts";

test("lead prompt begins after the second visitor message", () => {
  assert.equal(shouldPromptForLead(1), false);
  assert.equal(shouldPromptForLead(2), true);
  assert.equal(shouldPromptForLead(3), true);
});

test("name, email, phone, and address are all required lead details", () => {
  const contact = { name: "Sam", email: "sam@example.com", phone: "+1 555 0100", address: "12 Main Street" };
  assert.equal(LeadContactSchema.safeParse(contact).success, true);
  for (const field of Object.keys(contact)) {
    const incomplete = { ...contact };
    delete incomplete[field];
    assert.equal(LeadContactSchema.safeParse(incomplete).success, false, `${field} must be required`);
  }
});