// main.js — boot + hash router + the store.
// The store merges the sample figures in data.js with the household's own
// additions, kept in localStorage under one key. Nothing leaves the device.

const STORE_KEY = "dompet-keluarga-v1";

const store = {
  month: "2026-11",
  filter: "semua",
  query: "",
  extraTx: [],
  removedBase: [],
  goalExtra: {},

  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      this.extraTx = Array.isArray(saved.extraTx) ? saved.extraTx : [];
      this.removedBase = Array.isArray(saved.removedBase) ? saved.removedBase : [];
      this.goalExtra = saved.goalExtra && typeof saved.goalExtra === "object" ? saved.goalExtra : {};
      if (typeof saved.month === "string" && /^\d{4}-\d{2}$/.test(saved.month)) this.month = saved.month;
    } catch (e) { /* corrupted storage: start from the sample figures */ }
  },

  save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        extraTx: this.extraTx, removedBase: this.removedBase,
        goalExtra: this.goalExtra, month: this.month,
      }));
    } catch (e) { /* storage full or blocked: the page still works for this visit */ }
  },

  reset() {
    this.extraTx = [];
    this.removedBase = [];
    this.goalExtra = {};
    this.filter = "semua";
    this.query = "";
    this.save();
    render();
  },

  // All transactions the site knows about, newest first, each with a stable id.
  allTransactions() {
    const base = TRANSACTIONS
      .map((t, i) => ({ id: "b" + i, date: t.date, merchant: t.merchant, category: t.category, amount: t.amount }))
      .filter((t) => !this.removedBase.includes(t.id));
    const extra = this.extraTx.map((t) => ({ id: t.id, date: t.date, merchant: t.merchant, category: t.category, amount: t.amount }));
    return base.concat(extra).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.amount - a.amount));
  },

  monthTransactions() {
    return this.allTransactions().filter((t) => monthKey(t.date) === this.month);
  },

  categoryActual(catId) {
    return this.monthTransactions()
      .filter((t) => t.category === catId)
      .reduce((s, t) => s + t.amount, 0);
  },

  totalsFor(month) {
    const rows = this.allTransactions().filter((t) => monthKey(t.date) === month);
    const income = INCOME_SOURCES.reduce((s, x) => s + x.amount, 0);
    const saved = rows.filter((t) => t.category === "tabungan").reduce((s, t) => s + t.amount, 0);
    const spent = rows.filter((t) => t.category !== "tabungan").reduce((s, t) => s + t.amount, 0);
    return { income, spent, saved, remaining: income - spent - saved };
  },

  monthTotals() {
    return this.totalsFor(this.month);
  },

  prevMonthTotals() {
    const parts = this.month.split("-");
    let y = Number(parts[0]), m = Number(parts[1]) - 1;
    if (m === 0) { m = 12; y -= 1; }
    const key = y + "-" + String(m).padStart(2, "0");
    return this.totalsFor(key);
  },

  goalSaved(goal) {
    return goal.saved + (this.goalExtra[goal.id] || 0);
  },

  addTransaction(date, merchant, category, amount) {
    const id = "x" + Date.now().toString(36);
    this.extraTx.push({ id, date, merchant, category, amount });
    this.month = monthKey(date);
    this.save();
  },

  deleteTransaction(id) {
    if (id.charAt(0) === "b") {
      if (!this.removedBase.includes(id)) this.removedBase.push(id);
    } else {
      this.extraTx = this.extraTx.filter((t) => t.id !== id);
    }
    this.save();
  },

  contribute(goalId, amount) {
    this.goalExtra[goalId] = (this.goalExtra[goalId] || 0) + amount;
    this.save();
  },
};

const ROUTES = {
  "/dashboard": { title: "Dashboard", render: renderDashboard },
  "/transaksi": { title: "Transaksi", render: renderTransactions },
  "/anggaran": { title: "Anggaran", render: renderBudget },
  "/tujuan": { title: "Tujuan", render: renderGoals },
  "/laporan": { title: "Laporan", render: renderReport },
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "/dashboard";
  return ROUTES[hash] ? hash : "/dashboard";
}

function render() {
  const route = currentRoute();
  const view = document.getElementById("view");
  view.innerHTML = ROUTES[route].render(store);
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + route);
    if (a.getAttribute("href") === "#" + route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.getElementById("month-select").value = store.month;
  document.title = ROUTES[route].title + " — Dompet Keluarga";
  wireView(route);
}

function wireView(route) {
  if (route === "/transaksi") {
    const form = document.getElementById("add-form");
    if (form) {
      form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const data = new FormData(form);
        const date = String(data.get("date") || "").slice(0, 10);
        const merchant = String(data.get("merchant") || "").trim();
        const category = String(data.get("category") || "belanja");
        const amount = Math.round(Number(data.get("amount") || 0));
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !merchant || !(amount >= 1000)) return;
        store.addTransaction(date, merchant, category, amount);
        store.filter = "semua";
        store.query = "";
        render();
        const note = document.getElementById("view").querySelector(".form-grid");
        if (note) note.insertAdjacentHTML("afterend",
          '<p class="ok">✓ Transaksi "' + esc(merchant) + '" (' + formatIDR(amount) + ") ditambahkan.</p>");
      });
    }
    const cat = document.getElementById("filter-cat");
    if (cat) cat.addEventListener("change", () => { store.filter = cat.value; render(); });
    const q = document.getElementById("filter-q");
    if (q) q.addEventListener("input", () => { store.query = q.value; render(); });
  }
  document.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.deleteTransaction(btn.getAttribute("data-del"));
      render();
    });
  });
  document.querySelectorAll("[data-goal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.contribute(btn.getAttribute("data-goal"), Number(btn.getAttribute("data-amount") || 0));
      render();
    });
  });
}

function buildMonthOptions() {
  const select = document.getElementById("month-select");
  // Months from the sample data plus any month the household added a
  // transaction in, so the selector never goes blank after an add.
  const months = new Set(TRANSACTIONS.map((t) => monthKey(t.date)));
  store.extraTx.forEach((t) => months.add(monthKey(t.date)));
  months.add(store.month);
  Array.from(months).sort().reverse().forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = monthLabelID(m);
    select.appendChild(opt);
  });
  select.addEventListener("change", () => {
    store.month = select.value;
    store.save();
    render();
  });
}

document.getElementById("reset-btn").addEventListener("click", () => {
  if (window.confirm("Kembalikan semua data contoh seperti semula? Transaksi dan setoran yang Anda tambah akan dihapus.")) {
    store.reset();
  }
});

store.load();
buildMonthOptions();
window.addEventListener("hashchange", render);
render();
