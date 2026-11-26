// HomeLedger app: hash router and control wiring.
// Routes: #/ dashboard, #/transactions, #/budgets, #/bills, #/goals, #/reports.
// Every control on a page works: filters, add/delete, budget edits, bill
// toggles and goal top-ups all write through the store and re-render.
import { loadState, saveState, resetState, addTransaction, deleteTransaction, setBudget, toggleBill, addBill, addToGoal } from "./store.js";
import { viewDashboard, viewTransactions, viewBudgets, viewBills, viewGoals, viewReports } from "./views.js";

let state = loadState();
let txFilter = { category: "all", q: "" };

const NAV = [
  ["#/", "Dashboard"],
  ["#/transactions", "Transactions"],
  ["#/budgets", "Budgets"],
  ["#/bills", "Bills"],
  ["#/goals", "Goals"],
  ["#/reports", "Reports"],
];

function navHtml(route) {
  return NAV.map(([href, label]) => `<a href="${href}" class="${href === route ? "active" : ""}">${label}</a>`).join("");
}

function render() {
  const hash = location.hash || "#/";
  const route = hash.split("?")[0];
  const app = document.getElementById("app");
  const nav = document.getElementById("nav");
  if (nav) nav.innerHTML = navHtml(route);
  if (route === "#/transactions") app.innerHTML = viewTransactions(state, txFilter);
  else if (route === "#/budgets") app.innerHTML = viewBudgets(state);
  else if (route === "#/bills") app.innerHTML = viewBills(state);
  else if (route === "#/goals") app.innerHTML = viewGoals(state);
  else if (route === "#/reports") app.innerHTML = viewReports(state);
  else app.innerHTML = viewDashboard(state);
  window.scrollTo(0, 0);
}

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
}

document.addEventListener("submit", (event) => {
  const form = event.target;
  event.preventDefault();
  if (form.id === "filter-form") {
    txFilter = {
      category: form.elements.category.value,
      q: form.elements.q.value.trim(),
    };
    render();
    return;
  }
  if (form.id === "add-tx") {
    const amount = Number(form.elements.amount.value);
    if (!Number.isFinite(amount) || amount <= 0) return;
    addTransaction(state, {
      id: uid("t"),
      date: form.elements.date.value || "2026-11-26",
      description: form.elements.description.value.trim(),
      category: form.elements.category.value,
      amount: Math.round(amount * 100) / 100,
    });
    state = loadState();
    render();
    return;
  }
  if (form.id === "add-bill") {
    const amount = Number(form.elements.amount.value);
    if (!Number.isFinite(amount) || amount <= 0) return;
    addBill(state, {
      id: uid("b"),
      name: form.elements.name.value.trim(),
      amount: Math.round(amount * 100) / 100,
      due: form.elements.due.value || "2026-11-30",
      paid: false,
    });
    state = loadState();
    render();
    return;
  }
  if (form.classList.contains("edit-budget")) {
    const planned = Number(form.elements.planned.value);
    if (Number.isFinite(planned) && planned >= 0) {
      setBudget(state, form.dataset.category, Math.round(planned));
      state = loadState();
      render();
    }
    return;
  }
  if (form.classList.contains("add-goal")) {
    const amount = Number(form.elements.amount.value);
    if (Number.isFinite(amount) && amount > 0) {
      addToGoal(state, form.dataset.goal, Math.round(amount));
      state = loadState();
      render();
    }
  }
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-delete-tx],[data-toggle-bill],[data-reset]");
  if (!target) return;
  if (target.dataset.deleteTx) {
    deleteTransaction(state, target.dataset.deleteTx);
    state = loadState();
    render();
  } else if (target.dataset.toggleBill) {
    toggleBill(state, target.dataset.toggleBill);
    state = loadState();
    render();
  } else if (target.dataset.reset !== undefined) {
    state = resetState();
    txFilter = { category: "all", q: "" };
    render();
  }
});

window.addEventListener("hashchange", render);
render();
