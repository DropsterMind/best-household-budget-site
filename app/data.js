// HomeLedger seed data: the Alvarez household, November 2026.
// Every figure below is real data the site works with: the transactions add up
// to the category totals, the budgets add up to the plan, and income minus
// spending is the month's saving. The store (store.js) loads this once, then
// the household's own edits live in localStorage.
export const HOUSEHOLD = {
  name: "The Alvarez household",
  members: "Maya & Daniel Alvarez, Sofia (9) and Leo (6)",
  month: "November 2026",
  currency: "USD",
};

export const INCOME = [
  { id: "inc-1", date: "2026-11-01", source: "Maya Alvarez — salary (teacher)", amount: 3900 },
  { id: "inc-2", date: "2026-11-01", source: "Daniel Alvarez — salary (electrician)", amount: 2750 },
  { id: "inc-3", date: "2026-11-14", source: "Daniel Alvarez — weekend wiring job", amount: 200 },
];

export const CATEGORIES = [
  { key: "housing", label: "Housing", color: "#1d4d3b" },
  { key: "home", label: "Home & repairs", color: "#8a6d3b" },
  { key: "groceries", label: "Groceries", color: "#2e7d32" },
  { key: "transport", label: "Transport", color: "#1565c0" },
  { key: "utilities", label: "Utilities", color: "#6a1b9a" },
  { key: "dining", label: "Dining out", color: "#c62828" },
  { key: "entertainment", label: "Entertainment", color: "#ef6c00" },
  { key: "health", label: "Health", color: "#00838f" },
  { key: "kids", label: "Kids & school", color: "#ad1457" },
  { key: "clothing", label: "Clothing", color: "#5d4037" },
];

export const BUDGETS = [
  { category: "housing", planned: 1850 },
  { category: "home", planned: 300 },
  { category: "groceries", planned: 720 },
  { category: "transport", planned: 380 },
  { category: "utilities", planned: 290 },
  { category: "dining", planned: 240 },
  { category: "entertainment", planned: 150 },
  { category: "health", planned: 210 },
  { category: "kids", planned: 260 },
  { category: "clothing", planned: 120 },
  { category: "savings", planned: 1900 },
];

export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", description: "Monthly rent — Maple St apartment", category: "housing", amount: 1850.0 },
  { id: "t02", date: "2026-11-02", description: "GreenMart weekly shop", category: "groceries", amount: 142.3 },
  { id: "t03", date: "2026-11-02", description: "School lunch plan — Sofia & Leo", category: "kids", amount: 45.0 },
  { id: "t04", date: "2026-11-03", description: "Petrol — Shell, 38 litres", category: "transport", amount: 48.0 },
  { id: "t05", date: "2026-11-04", description: "Pizza night — Tony's", category: "dining", amount: 38.5 },
  { id: "t06", date: "2026-11-05", description: "Electric bill — City Power", category: "utilities", amount: 96.4 },
  { id: "t07", date: "2026-11-06", description: "Internet — Fibre 200 Mbps", category: "utilities", amount: 59.99 },
  { id: "t08", date: "2026-11-06", description: "Car insurance — monthly premium", category: "transport", amount: 132.0 },
  { id: "t09", date: "2026-11-07", description: "GreenMart weekly shop", category: "groceries", amount: 98.45 },
  { id: "t10", date: "2026-11-07", description: "Cinema — family movie night", category: "entertainment", amount: 32.0 },
  { id: "t11", date: "2026-11-08", description: "Sushi dinner — Sakura", category: "dining", amount: 64.2 },
  { id: "t12", date: "2026-11-09", description: "Metro card top-up — Daniel", category: "transport", amount: 34.0 },
  { id: "t13", date: "2026-11-09", description: "Art supplies — Sofia's class", category: "kids", amount: 32.4 },
  { id: "t14", date: "2026-11-10", description: "Pharmacy — cold medicine", category: "health", amount: 46.8 },
  { id: "t15", date: "2026-11-11", description: "FreshFarm Market — vegetables", category: "groceries", amount: 121.8 },
  { id: "t16", date: "2026-11-12", description: "Water bill — City Water", category: "utilities", amount: 42.1 },
  { id: "t17", date: "2026-11-12", description: "School trip — science museum", category: "kids", amount: 95.0 },
  { id: "t18", date: "2026-11-13", description: "Winter jackets — Sofia & Leo", category: "clothing", amount: 89.99 },
  { id: "t19", date: "2026-11-13", description: "Streaming — films & series", category: "entertainment", amount: 15.99 },
  { id: "t20", date: "2026-11-14", description: "Petrol — Shell, 36 litres", category: "transport", amount: 45.5 },
  { id: "t21", date: "2026-11-15", description: "Family brunch — The Corner Cafe", category: "dining", amount: 52.75 },
  { id: "t22", date: "2026-11-16", description: "GreenMart weekly shop", category: "groceries", amount: 86.2 },
  { id: "t23", date: "2026-11-16", description: "Soccer fees — Leo, winter term", category: "kids", amount: 60.0 },
  { id: "t24", date: "2026-11-17", description: "Dentist copay — Maya", category: "health", amount: 75.0 },
  { id: "t25", date: "2026-11-18", description: "Phone plan — family, 2 lines", category: "utilities", amount: 85.0 },
  { id: "t26", date: "2026-11-18", description: "GreenMart — top-up shop", category: "groceries", amount: 78.9 },
  { id: "t27", date: "2026-11-19", description: "Board game — Catan, family night", category: "entertainment", amount: 28.5 },
  { id: "t28", date: "2026-11-20", description: "Parking — downtown, 4 hours", category: "transport", amount: 18.0 },
  { id: "t29", date: "2026-11-21", description: "Costco run — bulk pantry", category: "groceries", amount: 154.6 },
  { id: "t30", date: "2026-11-21", description: "Anniversary dinner — La Mesa", category: "dining", amount: 96.4 },
  { id: "t31", date: "2026-11-22", description: "Takeaway Thai — Baan Thai", category: "dining", amount: 41.9 },
  { id: "t32", date: "2026-11-23", description: "Petrol — Shell, 33 litres", category: "transport", amount: 41.25 },
  { id: "t33", date: "2026-11-24", description: "GreenMart weekly shop", category: "groceries", amount: 64.15 },
  { id: "t34", date: "2026-11-24", description: "Flu shots — Maya & Daniel", category: "health", amount: 58.0 },
  { id: "t35", date: "2026-11-25", description: "Plumber — fixed the kitchen leak", category: "home", amount: 320.0 },
  { id: "t36", date: "2026-11-25", description: "Concert tickets — local jazz night", category: "entertainment", amount: 110.0 },
  { id: "t37", date: "2026-11-26", description: "Heating — gas top-up, cold snap", category: "utilities", amount: 64.2 },
  { id: "t38", date: "2026-11-26", description: "School shoes — Leo", category: "clothing", amount: 54.99 },
];

export const BILLS = [
  { id: "b01", name: "Rent — Maple St apartment", amount: 1850.0, due: "2026-11-01", paid: true },
  { id: "b02", name: "School lunch plan", amount: 45.0, due: "2026-11-02", paid: true },
  { id: "b03", name: "Electric — City Power", amount: 96.4, due: "2026-11-05", paid: true },
  { id: "b04", name: "Internet — Fibre 200 Mbps", amount: 59.99, due: "2026-11-06", paid: true },
  { id: "b05", name: "Car insurance", amount: 132.0, due: "2026-11-06", paid: true },
  { id: "b06", name: "Water — City Water", amount: 42.1, due: "2026-11-12", paid: true },
  { id: "b07", name: "Streaming — films & series", amount: 15.99, due: "2026-11-13", paid: true },
  { id: "b08", name: "Phone plan — family, 2 lines", amount: 85.0, due: "2026-11-18", paid: true },
  { id: "b09", name: "Gym — Riverside Fitness", amount: 29.0, due: "2026-11-20", paid: false },
  { id: "b10", name: "Credit card — November statement", amount: 412.0, due: "2026-11-27", paid: false },
];

export const GOALS = [
  { id: "g01", name: "Emergency fund", note: "Six months of essentials, for the unexpected.", saved: 8200, target: 10000 },
  { id: "g02", name: "Family holiday — Bali, July 2027", note: "Flights and a week by the sea for four.", saved: 1450, target: 2500 },
  { id: "g03", name: "New car", note: "Replace the 2014 hatchback before next winter.", saved: 3100, target: 12000 },
  { id: "g04", name: "Kids' education", note: "Sofia's and Leo's school fund, a little each month.", saved: 900, target: 5000 },
];

export const HISTORY = [
  { month: "Jun 2026", income: 6700, spent: 4380 },
  { month: "Jul 2026", income: 6850, spent: 4720 },
  { month: "Aug 2026", income: 6700, spent: 4150 },
  { month: "Sep 2026", income: 6850, spent: 4890 },
  { month: "Oct 2026", income: 6850, spent: 4208 },
  { month: "Nov 2026", income: 6850, spent: 4620.26 },
];
