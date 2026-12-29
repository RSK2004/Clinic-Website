// Tests for Phase 4: WhatsApp library & Booking form validation logic
import test from "node:test";
import assert from "node:assert/strict";
import { validateIndianPhone, validateName, buildBookingMessage } from "../src/lib/whatsapp.js";

test("validateIndianPhone accepts valid 10-digit Indian numbers starting 6-9", () => {
  const validNumbers = ["9876543210", "6380123456", "+91 9876543210", "09876543210", "919876543210"];
  for (const num of validNumbers) {
    const res = validateIndianPhone(num);
    assert.ok(res.isValid, `Should be valid: ${num}`);
    assert.equal(res.digits.length, 10, `Digits should be 10 long for ${num}`);
  }
});

test("validateIndianPhone rejects invalid numbers", () => {
  const invalidNumbers = ["5876543210", "98765", "123456789012", "abcdefghij"];
  for (const num of invalidNumbers) {
    const res = validateIndianPhone(num);
    assert.equal(res.isValid, false, `Should be invalid: ${num}`);
  }
});

test("validateName validates name length between 2 and 60 chars", () => {
  assert.equal(validateName("A").isValid, false);
  assert.equal(validateName("Rajesh Kumar").isValid, true);
  assert.equal(validateName("  Anitha  ").trimmed, "Anitha");
});

test("buildBookingMessage formats WhatsApp text correctly", () => {
  const msg = buildBookingMessage("Smile Dental Care", {
    name: "Rajesh Kumar",
    phone: "9876543210",
    date: "2027-01-15",
    time: "10:30",
    reason: "Tooth pain"
  });

  assert.ok(msg.includes("Hello Smile Dental Care"));
  assert.ok(msg.includes("Name: Rajesh Kumar"));
  assert.ok(msg.includes("Phone: 9876543210"));
  assert.ok(msg.includes("Time: 10:30"));
  assert.ok(msg.includes("Reason: Tooth pain"));
});
