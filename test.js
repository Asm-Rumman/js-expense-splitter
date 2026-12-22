// Run with: node test.js
const assert = require("assert");
const { settle } = require("./splitter");

// Basic: Ana paid 90, others paid nothing, 3 people.
let r = settle([{ payer: "Ana", amount: 90 }], ["Ana", "Ben", "Chi"]);
assert.strictEqual(r.total, 90);
assert.strictEqual(r.share, 30);
assert.deepStrictEqual(r.transfers, [
  { from: "Ben", to: "Ana", amount: 30 },
  { from: "Chi", to: "Ana", amount: 30 },
]);

// Several payers.
r = settle([{ payer: "Ana", amount: 60 }, { payer: "Ben", amount: 30 }], ["Ana", "Ben", "Chi"]);
assert.deepStrictEqual(r.transfers, [{ from: "Chi", to: "Ana", amount: 30 }]);

// Uneven cents: 100 split three ways must still sum exactly.
r = settle([{ payer: "Ana", amount: 100 }], ["Ana", "Ben", "Chi"]);
const sum = Object.values(r.balances).reduce((a, b) => a + Math.round(b * 100), 0);
assert.strictEqual(sum, 0);

// Nothing to settle.
r = settle([], ["Ana", "Ben"]);
assert.deepStrictEqual(r.transfers, []);

// Errors.
assert.throws(() => settle([{ payer: "Zed", amount: 5 }], ["Ana"]), /Unknown payer/);
assert.throws(() => settle([], []), /non-empty/);
assert.throws(() => settle([{ payer: "Ana", amount: -5 }], ["Ana"]), /Invalid amount/);

console.log("All tests passed.");
