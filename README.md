# JS Expense Splitter

A tiny, dependency-free JavaScript module that splits shared expenses equally and returns a short list of "who pays whom" transfers.

> A small learning demo with fictional names and amounts.

## Features

- Works in integer cents, so there are no floating-point surprises
- Distributes leftover cents fairly, so the totals always add up exactly
- Returns total, equal share, each person's balance (positive = is owed) and the transfers
- Input validation: unknown payer, negative amount, empty group

## Usage

~~~js
const { settle } = require("./splitter");
const result = settle(
  [{ payer: "Ana", amount: 90 }],
  ["Ana", "Ben", "Chi"]
);
// result.transfers -> Ben pays Ana 30, Chi pays Ana 30
~~~

Run the example with <code>node demo.js</code> (prints the total, each share and the transfers).

## Tests

~~~bash
node test.js
~~~

Prints "All tests passed." when every assertion holds (plain Node, no test framework).

## Limitations

- Equal split only (no per-person weights).
- Greedy matching of debtors and creditors: transfers are correct and few, but not guaranteed to be the minimum possible count.
