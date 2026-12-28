import { test } from "node:test";
import assert from "node:assert/strict";
import { formatINRShort } from "./format.js";

const cases = [
  [0, "₹0"],
  [999, "₹999"],
  [999.6, "₹1.0K"], // used to show ₹1000
  [1000, "₹1.0K"],
  [1500, "₹1.5K"],
  [99949, "₹99.9K"],
  [99950, "₹1.0L"],
  [99999, "₹1.0L"], // used to show ₹100.0K
  [100000, "₹1.0L"],
  [250000, "₹2.5L"],
];

for (const [amount, expected] of cases) {
  test(`${amount} is shown as ${expected}`, () => {
    assert.equal(formatINRShort(amount), expected);
  });
}
