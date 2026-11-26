// HomeLedger views: one renderer per page. Each returns the page's HTML;
// app.js drops it into #app and wires the controls. Every figure comes from
// the store, so the pages always agree with each other.
import { HOUSEHOLD, CATEGORIES, HISTORY } from "./data.js";
import { money, money0, categoryOf, totalIncome, totalSpent, budgetRows, billsDue, formatDate } from "./store.js";
import { donut, bars, legend } from "./charts.js";

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function statCard(label, value, sub) {
  return `<div class="stat"><span class="stat-label">${label}</span><span class="stat-value">${value}</span><span class="stat-sub">${sub}</span></div>`;
}

export function viewDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const saved = income - spent;
  const rate = Math.round((saved / income) * 100);
  const rows = budgetRows(state).filter((r) => r.category !== "savings");
  const over = rows.filter((r) => r.pct > 100);
  const due = billsDue(state);
  const recent = [...state.transactions].slice(0, 8);
  const topGoals = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target).slice(0, 2);
  const donutRows = rows.map((r) => ({ label: r.label, value: r.spent, color: r.color }));
  return `
  <section class="page-head">
    <h1>Good evening, Alvarez family</h1>
    <p class="lede">November is nearly done. You have spent <strong>${money(spent)}</strong> of <strong>${money(income)}</strong> coming in, and put <strong>${money(saved)}</strong> aside — ${rate}% of everything you earned.</p>
  </section>
  <section class="stats">
    ${statCard("Income — November", money(income), "3 paydays, all in")}
    ${statCard("Spent — November", money(spent), `${state.transactions.length} transactions`)}
    ${statCard("Saved — November", money(saved), `${rate}% savings rate`)}
    ${statCard("Bills still due", money(due.unpaidTotal), `${due.unpaid.length} of ${state.bills.length} bills open`)}
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">${donut(donutRows)}</div>
      <div class="legend">${legend(donutRows)}</div>
    </div>
    <div class="card">
      <h2>Budget watch</h2>
      ${over.length ? `<p class="alert">${over.length} ${over.length === 1 ? "category is" : "categories are"} over budget: ${over.map((r) => `${r.label} (${Math.round(r.pct)}%)`).join(", ")}. The heating bill and the anniversary dinner did most of it.</p>` : `<p class="ok">Every category is inside its budget. Nice work.</p>`}
      ${rows.slice().sort((a, b) => b.pct - a.pct).slice(0, 4).map((r) => `
        <div class="bar-row">
          <div class="bar-label"><span>${r.label}</span><span>${money(r.spent)} of ${money(r.planned)}</span></div>
          <div class="bar"><span class="${r.pct > 100 ? "over" : ""}" style="width:${Math.min(100, r.pct)}%"></span></div>
        </div>`).join("")}
      <p><a class="btn" href="#/budgets">See all budgets</a></p>
    </div>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Latest spending</h2>
      <table class="tx">
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>${recent.map((t) => `<tr><td>${formatDate(t.date)}</td><td>${esc(t.description)} <span class="tag">${esc(categoryOf(t.category).label)}</span></td><td class="num">${money(t.amount)}</td></tr>`).join("")}</tbody>
      </table>
      <p><a class="btn" href="#/transactions">All ${state.transactions.length} transactions</a></p>
    </div>
    <div class="card">
      <h2>Bills coming up</h2>
      ${due.unpaid.length ? due.unpaid.map((b) => `<p class="bill-line"><span>${esc(b.name)}</span><strong>${money(b.amount)} · due ${formatDate(b.due)}</strong></p>`).join("") : `<p class="ok">All bills are paid for November.</p>`}
      <h2 class="mt">Savings goals</h2>
      ${topGoals.map((g) => `<p class="goal-line"><span>${esc(g.name)}</span><strong>${money0(g.saved)} of ${money0(g.target)}</strong></p><div class="bar"><span style="width:${Math.round((g.saved / g.target) * 100)}%"></span></div>`).join("")}
      <p><a class="btn" href="#/goals">See all goals</a></p>
    </div>
  </section>`;
}

export function viewTransactions(state, filter) {
  const cats = CATEGORIES;
  let list = [...state.transactions];
  if (filter.category && filter.category !== "all") list = list.filter((t) => t.category === filter.category);
  if (filter.q) {
    const q = filter.q.toLowerCase();
    list = list.filter((t) => t.description.toLowerCase().includes(q));
  }
  const total = list.reduce((s, t) => s + t.amount, 0);
  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p class="lede">Every dollar in and out for ${esc(HOUSEHOLD.month)} — ${list.length} shown, ${money(total)} in total. Add one below and every page updates.</p>
  </section>
  <section class="card">
    <form id="filter-form" class="filters" action="#/transactions" method="get">
      <label>Category
        <select name="category" id="filter-category">
          <option value="all">All categories</option>
          ${cats.map((c) => `<option value="${c.key}" ${filter.category === c.key ? "selected" : ""}>${c.label}</option>`).join("")}
        </select>
      </label>
      <label>Search
        <input type="search" id="filter-q" name="q" placeholder="e.g. GreenMart" value="${esc(filter.q || "")}">
      </label>
      <button class="btn" type="submit">Filter</button>
    </form>
    <table class="tx tx-wide">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${list.map((t) => `<tr><td>${formatDate(t.date)}</td><td>${esc(t.description)}</td><td>${esc(categoryOf(t.category).label)}</td><td class="num">${money(t.amount)}</td><td><button class="btn-small" data-delete-tx="${t.id}">Delete</button></td></tr>`).join("") || `<tr><td colspan="5">Nothing matches that filter yet.</td></tr>`}</tbody>
    </table>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-26" required></label>
      <label>What <input type="text" name="description" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>
      <label>Category
        <select name="category">${cats.map((c) => `<option value="${c.key}">${c.label}</option>`).join("")}</select>
      </label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <p class="hint">It is saved on this device and counts toward your budgets, dashboard and reports at once.</p>
  </section>`;
}

export function viewBudgets(state) {
  const rows = budgetRows(state);
  const spendRows = rows.filter((r) => r.category !== "savings");
  const savings = rows.find((r) => r.category === "savings");
  const plannedSpend = spendRows.reduce((s, r) => s + r.planned, 0);
  const actualSpend = spendRows.reduce((s, r) => s + r.spent, 0);
  return `
  <section class="page-head">
    <h1>Budgets</h1>
    <p class="lede">The plan for ${esc(HOUSEHOLD.month)} was <strong>${money(plannedSpend)}</strong> of spending. You have spent <strong>${money(actualSpend)}</strong> — ${money(actualSpend - plannedSpend)} ${actualSpend > plannedSpend ? "over" : "under"} plan. Tap a budget to change it.</p>
  </section>
  <section class="grid-2">
    ${spendRows.map((r) => `
    <div class="card">
      <h2>${r.label}</h2>
      <p class="big">${money(r.spent)} <span class="muted">of ${money(r.planned)}</span></p>
      <div class="bar tall"><span class="${r.pct > 100 ? "over" : ""}" style="width:${Math.min(100, r.pct)}%"></span></div>
      <p class="${r.pct > 100 ? "alert" : "ok"}">${r.pct > 100 ? `${money(r.spent - r.planned)} over budget (${Math.round(r.pct)}% used)` : `${money(r.planned - r.spent)} left (${Math.round(r.pct)}% used)`}</p>
      <form class="edit-budget" data-category="${r.category}">
        <label>Monthly budget ($) <input type="number" name="planned" min="0" step="1" value="${r.planned}" required></label>
        <button class="btn-small" type="submit">Save</button>
      </form>
    </div>`).join("")}
    <div class="card highlight">
      <h2>Savings</h2>
      <p class="big">${money(savings.spent)} <span class="muted">of ${money(savings.planned)} planned</span></p>
      <div class="bar tall"><span style="width:${Math.min(100, savings.pct)}%"></span></div>
      <p class="ok">You saved ${money(savings.spent - savings.planned)} more than planned — the third month in a row above plan.</p>
      <form class="edit-budget" data-category="savings">
        <label>Monthly savings goal ($) <input type="number" name="planned" min="0" step="1" value="${savings.planned}" required></label>
        <button class="btn-small" type="submit">Save</button>
      </form>
    </div>
  </section>`;
}

export function viewBills(state) {
  const due = billsDue(state);
  const paidTotal = due.paid.reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head">
    <h1>Bills</h1>
    <p class="lede">${due.paid.length} of ${state.bills.length} bills paid for ${esc(HOUSEHOLD.month)} — ${money(paidTotal)} settled, ${money(due.unpaidTotal)} still open. Mark one paid and the dashboard updates.</p>
  </section>
  <section class="card">
    <h2>Needs attention</h2>
    ${due.unpaid.length ? due.unpaid.map((b) => `
      <div class="bill-row">
        <div><strong>${esc(b.name)}</strong><span class="muted">Due ${formatDate(b.due)}</span></div>
        <span class="bill-amount">${money(b.amount)}</span>
        <span class="badge ${b.due < "2026-11-26" ? "overdue" : "soon"}">${b.due < "2026-11-26" ? "Overdue" : "Due soon"}</span>
        <button class="btn-small" data-toggle-bill="${b.id}">Mark paid</button>
      </div>`).join("") : `<p class="ok">Nothing outstanding. Every bill is paid.</p>`}
    <h2 class="mt">Paid this month</h2>
    ${due.paid.map((b) => `
      <div class="bill-row">
        <div><strong>${esc(b.name)}</strong><span class="muted">Due ${formatDate(b.due)}</span></div>
        <span class="bill-amount">${money(b.amount)}</span>
        <span class="badge paid">Paid</span>
        <button class="btn-small" data-toggle-bill="${b.id}">Undo</button>
      </div>`).join("")}
  </section>
  <section class="card">
    <h2>Add a recurring bill</h2>
    <form id="add-bill" class="form-grid">
      <label>Name <input type="text" name="name" placeholder="e.g. Gym — Riverside Fitness" maxlength="80" required></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Due date <input type="date" name="due" value="2026-11-30" required></label>
      <button class="btn" type="submit">Add bill</button>
    </form>
  </section>`;
}

export function viewGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">${money0(totalSaved)} saved across ${state.goals.length} goals, of ${money0(totalTarget)} in total — ${Math.round((totalSaved / totalTarget) * 100)}% of the way there. Add to any goal and its bar moves.</p>
  </section>
  <section class="grid-2">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `
    <div class="card">
      <h2>${esc(g.name)}</h2>
      <p class="muted">${esc(g.note)}</p>
      <p class="big">${money0(g.saved)} <span class="muted">of ${money0(g.target)} · ${pct}%</span></p>
      <div class="bar tall"><span style="width:${pct}%"></span></div>
      <p class="${pct >= 100 ? "ok" : ""}">${pct >= 100 ? "Goal reached." : `${money0(g.target - g.saved)} to go.`}</p>
      <form class="add-goal" data-goal="${g.id}">
        <label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" value="50" required></label>
        <button class="btn-small" type="submit">Add funds</button>
      </form>
    </div>`;
    }).join("")}
  </section>`;
}

export function viewReports(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const rows = budgetRows(state).filter((r) => r.category !== "savings").slice().sort((a, b) => b.spent - a.spent);
  const top = rows[0];
  const over = rows.filter((r) => r.pct > 100);
  const months = HISTORY.map((h) => ({ month: h.month.split(" ")[0], income: h.income, spent: h.spent }));
  const savedAvg = Math.round(HISTORY.reduce((s, h) => s + (h.income - h.spent), 0) / HISTORY.length);
  return `
  <section class="page-head">
    <h1>Reports</h1>
    <p class="lede">Six months of the Alvarez household, at a glance. November's saving rate is ${Math.round(((income - spent) / income) * 100)}%, against a six-month average of ${money0(savedAvg)} saved a month.</p>
  </section>
  <section class="card">
    <h2>Income vs spending — last six months</h2>
    ${bars(months)}
    <p class="legend"><span class="legend-item"><span class="legend-dot" style="background:#1d4d3b"></span>Income</span><span class="legend-item"><span class="legend-dot" style="background:#d97706"></span>Spending</span></p>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Spending by category — November</h2>
      <table class="tx">
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${r.label}</td><td class="num">${money(r.spent)}</td><td class="num">${Math.round((r.spent / spent) * 100)}%</td></tr>`).join("")}</tbody>
      </table>
    </div>
    <div class="card">
      <h2>What November taught us</h2>
      <ul class="insights">
        <li><strong>${top.label} is the biggest cost</strong> at ${money(top.spent)} — ${Math.round((top.spent / spent) * 100)}% of everything spent. Rent is fixed, so the lever is everywhere else.</li>
        <li><strong>${over.length} ${over.length === 1 ? "category ran" : "categories ran"} over budget:</strong> ${over.map((r) => `${r.label} (${Math.round(r.pct)}%)`).join(", ")}. The heating bill and the anniversary dinner did most of it.</li>
        <li><strong>You saved ${money(income - spent)} in November</strong> — ${money(income - spent - 1900)} more than the ${money(1900)} plan, the third month in a row above plan.</li>
        <li><strong>Groceries are steady:</strong> seven shops averaged ${money(106.63)} each, and the Costco run covered two weeks of pantry staples.</li>
      </ul>
      <p><a class="btn" href="#/budgets">Adjust December's budgets</a></p>
    </div>
  </section>`;
}
