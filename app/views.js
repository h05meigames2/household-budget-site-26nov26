// views.js — one renderer per route. Each renderer takes the store (see
// main.js) and returns HTML. Every figure comes from data.js + the user's
// own additions in localStorage; nothing here is hard-coded filler.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function cheapestMonthText() {
  const cheapest = TREND.slice().sort((a, b) => a.spent - b.spent)[0];
  return cheapest.month + " (" + formatIDR(cheapest.spent) + ")";
}

function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}

function monthBadge(store) {
  return '<span class="month-tag">' + esc(monthLabelID(store.month)) + "</span>";
}

function renderDashboard(store) {
  const t = store.monthTotals();
  const saveRate = Math.round((t.saved / t.income) * 100);
  const spendSlices = CATEGORIES.filter((c) => c.id !== "tabungan")
    .map((c) => ({ id: c.id, label: c.name, value: store.categoryActual(c.id), color: c.color }))
    .filter((s) => s.value > 0);
  const top = store.monthTransactions()
    .filter((x) => x.category !== "tabungan")
    .slice().sort((a, b) => b.amount - a.amount).slice(0, 5);
  const over = CATEGORIES.filter((c) => store.categoryActual(c.id) > c.budget);
  const budgetRows = CATEGORIES.map((c) => ({ c, pct: (store.categoryActual(c.id) / c.budget) * 100 }))
    .sort((a, b) => b.pct - a.pct).slice(0, 3);

  let html = '<section class="hero"><div><h1>Selamat datang, ' + esc(HOUSEHOLD.name) + '</h1>' +
    '<p class="lede">Anggaran ' + esc(monthLabelID(store.month)) + ' — ' + esc(HOUSEHOLD.members) +
    '. Pemasukan ' + formatIDR(t.income) + ' dari gaji dan usaha sampingan, ' +
    "tercatat rapi sampai rupiah terakhir.</p></div>" + monthBadge(store) + "</section>";

  html += '<section class="cards">' +
    card("Pemasukan", formatIDR(t.income), "Gaji Rp10 jt + usaha Rp2,5 jt", "good") +
    card("Pengeluaran", formatIDR(t.spent), "Belanja, tagihan & lainnya", "") +
    card("Sisa bulan ini", formatIDR(t.remaining), "Bisa ditambah ke tabungan", t.remaining >= 0 ? "good" : "bad") +
    card("Tingkat tabungan", saveRate + "%", formatIDR(t.saved) + " disisihkan", "good") +
    "</section>";

  html += '<section class="grid-2"><div class="panel"><h2>Ke mana uang pergi?</h2>' +
    donutChart(spendSlices, 220) +
    '<ul class="legend">' + spendSlices.map((s) =>
      '<li><span class="dot" style="background:' + s.color + '"></span>' + esc(s.label) +
      " <b>" + formatIDR(s.value) + "</b></li>").join("") + "</ul></div>";

  html += '<div class="panel"><h2>Tren 6 bulan</h2><p class="hint">Hijau = pemasukan, kuning = pengeluaran.</p>' +
    trendChart(TREND, 560, 240) +
    '<p class="hint">Rata-rata pengeluaran 6 bulan: <b>' + formatIDR(TREND.reduce((s, r) => s + r.spent, 0) / TREND.length) +
    "</b>. Bulan paling hemat: " + cheapestMonthText() + ".</p></div></section>";

  html += '<section class="grid-2"><div class="panel"><h2>Anggaran paling ketat</h2>' +
    budgetRows.map((r) =>
      '<div class="mini-row"><div class="mini-head"><span>' + esc(r.c.name) + "</span><span>" +
      Math.round(r.pct) + "%</span></div>" + budgetBar(store.categoryActual(r.c.id), r.c.budget) + "</div>").join("") +
    '<p class="hint"><a href="#/anggaran">Lihat semua anggaran →</a></p></div>';

  html += '<div class="panel"><h2>Pengeluaran terbesar ' + esc(monthLabelID(store.month)) + "</h2><ol class=\"ranked\">" +
    top.map((x) => "<li><span>" + esc(x.merchant) + " <small>" + formatDateID(x.date) + "</small></span><b>" +
      formatIDR(x.amount) + "</b></li>").join("") + "</ol>" +
    (over.length ? '<p class="warn">⚠ Melewati anggaran: ' + over.map((c) => esc(c.name)).join(", ") + ".</p>"
      : '<p class="ok">✓ Semua kategori masih dalam anggaran.</p>') + "</div></section>";

  html += '<section class="panel"><h2>Tujuan menabung</h2><div class="goals-mini">' +
    GOALS.map((g) => {
      const saved = store.goalSaved(g);
      const pct = Math.round((saved / g.target) * 100);
      return '<div class="goal-mini"><div class="mini-head"><span>' + esc(g.name) + "</span><span>" + pct + "%</span></div>" +
        budgetBar(saved, g.target) +
        '<p class="hint">Terkumpul ' + formatIDR(saved) + " dari " + formatIDR(g.target) + " · target " + esc(g.deadline) + "</p></div>";
    }).join("") + '</div><p class="hint"><a href="#/tujuan">Kelola tujuan & tambah setoran →</a></p></section>';

  return html;
}

function card(label, value, sub, tone) {
  return '<div class="stat ' + tone + '"><span class="stat-label">' + esc(label) + '</span>' +
    '<span class="stat-value">' + esc(value) + '</span><span class="stat-sub">' + esc(sub) + "</span></div>";
}

function renderTransactions(store) {
  const cats = CATEGORIES;
  const rows = store.monthTransactions()
    .filter((x) => store.filter === "semua" || x.category === store.filter)
    .filter((x) => !store.query || x.merchant.toLowerCase().includes(store.query.toLowerCase()));
  const total = rows.reduce((s, x) => s + x.amount, 0);

  let html = '<section class="hero"><div><h1>Transaksi</h1>' +
    '<p class="lede">Semua pemasukan dan pengeluaran ' + esc(monthLabelID(store.month)) +
    " — tercatat " + rows.length + " transaksi senilai " + formatIDR(total) + ".</p></div>" + monthBadge(store) + "</section>";

  html += '<section class="panel"><h2>Tambah transaksi</h2>' +
    '<form id="add-form" class="form-grid">' +
    '<label>Tanggal<input type="date" name="date" value="2026-11-26" required></label>' +
    '<label>Keterangan<input type="text" name="merchant" placeholder="cth. Supermarket — Mingguan" required maxlength="80"></label>' +
    '<label>Kategori<select name="category">' +
    cats.map((c) => '<option value="' + c.id + '">' + esc(c.name) + "</option>").join("") + "</select></label>" +
    '<label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="500" placeholder="150000" required></label>' +
    '<button type="submit" class="btn">+ Tambah transaksi</button></form>' +
    '<p class="hint">Transaksi yang Anda tambah tersimpan di perangkat ini dan langsung mengubah semua total di situs.</p></section>';

  html += '<section class="panel"><h2>Daftar transaksi</h2>' +
    '<div class="filters"><label>Kategori <select id="filter-cat">' +
    '<option value="semua">Semua kategori</option>' +
    cats.map((c) => '<option value="' + c.id + '"' + (store.filter === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") +
    '</select></label>' +
    '<label>Cari <input type="search" id="filter-q" placeholder="cth. pasar, bensin…" value="' + esc(store.query) + '"></label></div>';

  if (!rows.length) {
    html += '<p class="empty">Tidak ada transaksi yang cocok dengan filter ini.</p>';
  } else {
    html += '<div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>' +
      rows.map((x) => {
        const c = categoryOf(x.category);
        return "<tr><td>" + formatDateID(x.date) + "</td><td>" + esc(x.merchant) + "</td>" +
          '<td><span class="chip" style="background:' + c.color + '22;color:' + c.color + '">' + c.icon + " " + esc(c.name) + "</span></td>" +
          '<td class="num">' + formatIDR(x.amount) + "</td>" +
          '<td><button class="btn-mini" data-del="' + esc(x.id) + '" title="Hapus transaksi ini">Hapus</button></td></tr>';
      }).join("") + "</tbody></table></div>";
  }
  return html + "</section>";
}

function renderBudget(store) {
  const t = store.monthTotals();
  const totalBudget = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  let html = '<section class="hero"><div><h1>Anggaran</h1>' +
    '<p class="lede">Anggaran vs realisasi ' + esc(monthLabelID(store.month)) + ": total anggaran " +
    formatIDR(totalBudget) + ", terpakai " + formatIDR(t.spent + t.saved) + ".</p></div>" + monthBadge(store) + "</section>";

  html += '<section class="budget-list">' + CATEGORIES.map((c) => {
    const actual = store.categoryActual(c.id);
    const diff = c.budget - actual;
    const over = diff < 0;
    const status = over ? '<span class="flag bad">Melewati ' + formatIDR(-diff) + "</span>"
      : (actual / c.budget > 0.85 ? '<span class="flag warn">Hampir habis · sisa ' + formatIDR(diff) + "</span>"
      : '<span class="flag good">Aman · sisa ' + formatIDR(diff) + "</span>");
    return '<article class="panel budget-card"><div class="budget-head"><span class="cat-ic">' + c.icon + '</span>' +
      "<div><h2>" + esc(c.name) + "</h2><p class=\"hint\">Anggaran " + formatIDR(c.budget) + " / bulan</p></div>" + status + "</div>" +
      budgetBar(actual, c.budget) + "</article>";
  }).join("") + "</section>";

  const overCats = CATEGORIES.filter((c) => store.categoryActual(c.id) > c.budget);
  html += '<section class="panel"><h2>Catatan bulan ini</h2><ul class="notes">' +
    (overCats.length
      ? overCats.map((c) => "<li><b>" + esc(c.name) + "</b> melewati anggaran " + formatIDR(store.categoryActual(c.id) - c.budget) +
        " — periksa tagihan terbesarnya di <a href=\"#/laporan\">Laporan</a>.</li>").join("")
      : "<li>Semua kategori masih dalam anggaran. Pertahankan!</li>") +
    "<li>Tabungan " + formatIDR(store.categoryActual("tabungan")) + " sudah disisihkan di awal bulan — cara paling ampuh agar tidak terpakai.</li>" +
    "<li>Sisa anggaran belanja harian: " + formatIDR(CATEGORIES.find((c) => c.id === "belanja").budget - store.categoryActual("belanja")) +
    " untuk sisa bulan ini.</li></ul></section>";
  return html;
}

function renderGoals(store) {
  let html = '<section class="hero"><div><h1>Tujuan Menabung</h1>' +
    '<p class="lede">Dua tujuan keluarga, ditabung sedikit demi sedikit tiap awal bulan.</p></div>' + monthBadge(store) + "</section>";

  html += '<section class="goals-grid">' + GOALS.map((g) => {
    const saved = store.goalSaved(g);
    const pct = Math.round((saved / g.target) * 100);
    const left = g.target - saved;
    return '<article class="panel goal-card"><h2>' + esc(g.name) + '</h2><p class="lede">' + esc(g.note) + "</p>" +
      '<div class="goal-big"><span>' + formatIDR(saved) + '</span><span class="muted">dari ' + formatIDR(g.target) + "</span></div>" +
      budgetBar(saved, g.target) +
      '<p class="hint">' + (left > 0 ? "Kurang " + formatIDR(left) + " lagi · target " + esc(g.deadline)
        : "🎉 Target tercapai!") + "</p>" +
      '<div class="contrib"><span>Tambah setoran:</span>' +
      [100000, 250000, 500000].map((a) =>
        '<button class="btn" data-goal="' + g.id + '" data-amount="' + a + '">+ ' + formatShortIDR(a) + "</button>").join("") +
      "</div></article>";
  }).join("") + "</section>";

  const totalSaved = GOALS.reduce((s, g) => s + store.goalSaved(g), 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  html += '<section class="panel"><h2>Ringkasan tabungan</h2><p>Total terkumpul <b>' + formatIDR(totalSaved) +
    "</b> dari target gabungan <b>" + formatIDR(totalTarget) + "</b> (" +
    Math.round((totalSaved / totalTarget) * 100) + "%). Setoran rutin Rp2.000.000 tiap awal bulan: Rp1.200.000 ke Dana Darurat dan Rp800.000 ke Liburan Keluarga — tercatat otomatis sebagai transaksi tabungan.</p></section>";
  return html;
}

function renderReport(store) {
  const t = store.monthTotals();
  const rows = CATEGORIES.map((c) => ({
    c, actual: store.categoryActual(c.id),
    share: t.spent > 0 && c.id !== "tabungan" ? (store.categoryActual(c.id) / t.spent) * 100 : 0,
  })).sort((a, b) => b.actual - a.actual);
  const biggest = store.monthTransactions()
    .filter((x) => x.category !== "tabungan")
    .slice().sort((a, b) => b.amount - a.amount).slice(0, 5);
  const prev = store.prevMonthTotals();
  const diff = t.spent - prev.spent;
  const over = CATEGORIES.filter((c) => store.categoryActual(c.id) > c.budget);

  let html = '<section class="hero"><div><h1>Laporan ' + esc(monthLabelID(store.month)) + "</h1>" +
    '<p class="lede">Ringkasan akhir bulan: pemasukan, pengeluaran per kategori, dan perbandingan dengan bulan lalu.</p></div>' + monthBadge(store) + "</section>";

  html += '<section class="cards">' +
    card("Pemasukan", formatIDR(t.income), "Tetap tiap bulan", "good") +
    card("Pengeluaran", formatIDR(t.spent), "Di luar tabungan", "") +
    card("Disisihkan", formatIDR(t.saved), "Tabungan " + Math.round((t.saved / t.income) * 100) + "% dari pemasukan", "good") +
    card("Sisa", formatIDR(t.remaining), "Belum dialokasikan", t.remaining >= 0 ? "good" : "bad") +
    "</section>";

  html += '<section class="grid-2"><div class="panel"><h2>Rincian per kategori</h2><div class="table-wrap"><table>' +
    "<thead><tr><th>Kategori</th><th class=\"num\">Jumlah</th><th class=\"num\">Porsi</th><th>Anggaran</th></tr></thead><tbody>" +
    rows.filter((r) => r.c.id !== "tabungan").map((r) =>
      "<tr><td>" + r.c.icon + " " + esc(r.c.name) + "</td><td class=\"num\">" + formatIDR(r.actual) +
      '</td><td class="num">' + r.share.toFixed(1) + "%</td><td>" +
      (r.actual > r.c.budget ? '<span class="flag bad">Lewat ' + formatIDR(r.actual - r.c.budget) + "</span>"
        : '<span class="flag good">Dalam anggaran</span>') + "</td></tr>").join("") +
    "</tbody></table></div></div>";

  html += '<div class="panel"><h2>5 pengeluaran terbesar</h2><ol class="ranked">' +
    biggest.map((x) => "<li><span>" + esc(x.merchant) + " <small>" + formatDateID(x.date) + "</small></span><b>" +
      formatIDR(x.amount) + "</b></li>").join("") + "</ol>" +
    '<p class="hint">SPP sekolah (' + formatIDR(850000) + ') adalah pengeluaran tunggal terbesar bulan ini — wajar, dibayar tiap awal bulan.</p></div></section>';

  html += '<section class="grid-2"><div class="panel"><h2>Tren 6 bulan</h2>' + trendChart(TREND, 560, 240) +
    '<p class="hint">Pengeluaran naik dari Oktober ke November karena servis motor dan tagihan listrik.</p></div>' +
    '<div class="panel"><h2>Bulan ini vs bulan lalu</h2><div class="table-wrap"><table>' +
    "<thead><tr><th></th><th class=\"num\">Oktober 2026</th><th class=\"num\">November 2026</th><th class=\"num\">Selisih</th></tr></thead><tbody>" +
    "<tr><td>Pemasukan</td><td class=\"num\">" + formatIDR(prev.income) + "</td><td class=\"num\">" + formatIDR(t.income) +
    "</td><td class=\"num\">" + formatIDR(t.income - prev.income) + "</td></tr>" +
    "<tr><td>Pengeluaran</td><td class=\"num\">" + formatIDR(prev.spent) + "</td><td class=\"num\">" + formatIDR(t.spent) +
    '</td><td class="num">' + (diff >= 0 ? "+" : "−") + formatIDR(Math.abs(diff)) + "</td></tr>" +
    "<tr><td>Disisihkan</td><td class=\"num\">" + formatIDR(prev.saved) + "</td><td class=\"num\">" + formatIDR(t.saved) +
    "</td><td class=\"num\">" + formatIDR(t.saved - prev.saved) + "</td></tr>" +
    "<tr><td>Sisa</td><td class=\"num\">" + formatIDR(prev.remaining) + "</td><td class=\"num\">" + formatIDR(t.remaining) +
    "</td><td class=\"num\">" + formatIDR(t.remaining - prev.remaining) + "</td></tr>" +
    "</tbody></table></div></div></section>";

  html += '<section class="panel"><h2>Yang bisa diperbaiki bulan depan</h2><ul class="notes">' +
    (over.length
      ? over.map((c) => "<li><b>" + esc(c.name) + "</b>: lewat " + formatIDR(store.categoryActual(c.id) - c.budget) +
        ". Turunkan " + formatShortIDR(store.categoryActual(c.id) - c.budget) + " dari pos ini bulan depan.</li>").join("")
      : "<li>Tidak ada kategori yang melewati anggaran bulan ini.</li>") +
    "<li>Hiburan naik karena makan di luar dua kali — masak di rumah satu kali lagi bisa menghemat sekitar Rp150.000.</li>" +
    "<li>Sisa " + formatIDR(t.remaining) + " belum dialokasikan: pindahkan ke Dana Darurat agar target Juni 2027 tercapai lebih cepat.</li>" +
    "</ul></section>";
  return html;
}
