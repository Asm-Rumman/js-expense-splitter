// Run with: node demo.js
const { settle } = require("./splitter");

const result = settle(
  [
    { payer: "Ana", amount: 120.5, note: "groceries" },
    { payer: "Ben", amount: 45, note: "transport" },
  ],
  ["Ana", "Ben", "Chi"]
);
console.log("Total:", result.total, "| Each share:", result.share.toFixed(2));
for (const t of result.transfers) console.log(t.from + " pays " + t.to + " " + t.amount.toFixed(2));
