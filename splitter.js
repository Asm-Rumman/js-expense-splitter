// Split shared expenses and work out who pays whom.
// Amounts are handled in integer cents to avoid floating-point errors.

/**
 * @param {Array<{payer: string, amount: number, note?: string}>} expenses amounts in normal currency units
 * @param {string[]} people everyone who shares the costs equally
 * @returns {{total: number, share: number, balances: Object<string, number>, transfers: Array<{from: string, to: string, amount: number}>}}
 */
function settle(expenses, people) {
  if (!Array.isArray(people) || people.length === 0) throw new Error("people must be a non-empty array");
  const cents = (x) => Math.round(x * 100);
  const paid = Object.fromEntries(people.map((p) => [p, 0]));
  let total = 0;
  for (const e of expenses) {
    if (!(e.payer in paid)) throw new Error("Unknown payer: " + e.payer);
    if (!(e.amount >= 0)) throw new Error("Invalid amount for " + e.payer);
    paid[e.payer] += cents(e.amount);
    total += cents(e.amount);
  }

  // Equal shares in cents; the remainder cents go to the first people so the sum is exact.
  const base = Math.floor(total / people.length);
  let remainder = total - base * people.length;
  const balances = {};
  for (const p of people) {
    const owes = base + (remainder-- > 0 ? 1 : 0);
    balances[p] = paid[p] - owes; // positive: is owed money, negative: owes money
  }

  const creditors = people.filter((p) => balances[p] > 0).map((p) => ({ p, c: balances[p] }));
  const debtors = people.filter((p) => balances[p] < 0).map((p) => ({ p, c: -balances[p] }));
  const transfers = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].c, creditors[j].c);
    transfers.push({ from: debtors[i].p, to: creditors[j].p, amount: pay / 100 });
    debtors[i].c -= pay;
    creditors[j].c -= pay;
    if (debtors[i].c === 0) i++;
    if (creditors[j].c === 0) j++;
  }

  const out = {};
  for (const p of people) out[p] = balances[p] / 100;
  return { total: total / 100, share: total / people.length / 100, balances: out, transfers };
}

if (typeof module !== "undefined") module.exports = { settle };
