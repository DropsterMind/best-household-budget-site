// HomeLedger store: the household's working data.
// Loads the seed from data.js once, then keeps the household's own edits in
// localStorage (key "homeledger-v1"). Every figure the site shows comes from
// here, so the dashboard, budgets and reports always agree.
import { INCOME, TRANSACTIONS, BUDGETS, BILLS, GOALS, CATEGORIES } from "./data.js";

const KEY = "homeledger-v1";

function deepCopy(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadSeed() {
  return {
    income: deepCopy(INCOME),
    transactions: deepCopy(TRANSACTIONS),
    budgets: deepCopy(BUDGETS),
    bills: deepCopy(BILLS),
    goals: deepCopy(GOALS),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && Array.isArray(saved.transactions) && Array.isArray(saved.budgets)) {
        return saved;
      }
    }
  } catch (err) {
    // A browser that refuses storage just runs on the seed data.
  }
  return loadSeed();
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    // Storage full or refused: the page still works for this visit.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch (err) {
    // Nothing to clear.
  }
  return loadSeed();
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function categoryOf(key) {
  return CATEGORIES.find((c) => c.key === key) || { key, label: key, color: "#666666" };
}

export function totalIncome(state) {
  return state.income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent(state) {
  return state.transactions.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory(state) {
  const out = {};
  for (const row of state.transactions) {
    out[row.category] = (out[row.category] || 0) + row.amount;
  }
  return out;
}

export function budgetRows(state) {
  const spent = spentByCategory(state);
  return state.budgets.map((b) => {
    if (b.category === "savings") {
      const saved = totalIncome(state) - totalSpent(state);
      return { category: "savings", label: "Savings", color: "#1d4d3b", planned: b.planned, spent: saved, pct: (saved / b.planned) * 100 };
    }
    const cat = categoryOf(b.category);
    const used = spent[b.category] || 0;
    return { category: b.category, label: cat.label, color: cat.color, planned: b.planned, spent: used, pct: (used / b.planned) * 100 };
  });
}

export function billsDue(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  return { unpaid, paid, unpaidTotal: unpaid.reduce((s, b) => s + b.amount, 0) };
}

export function addTransaction(state, tx) {
  state.transactions.push(tx);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  saveState(state);
  return state;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
  return state;
}

export function setBudget(state, category, planned) {
  const row = state.budgets.find((b) => b.category === category);
  if (row) row.planned = planned;
  saveState(state);
  return state;
}

export function toggleBill(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  saveState(state);
  return state;
}

export function addBill(state, bill) {
  state.bills.push(bill);
  state.bills.sort((a, b) => (a.due < b.due ? -1 : 1));
  saveState(state);
  return state;
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
  saveState(state);
  return state;
}

export function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[m - 1]} ${d}`;
}
