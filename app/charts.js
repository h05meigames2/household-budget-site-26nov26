// charts.js — hand-drawn SVG charts, no library. Every chart is built from
// the real figures in data.js, so the pictures always match the tables.

function donutChart(slices, size) {
  // slices: [{label, value, color}] — returns an SVG string.
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  let angle = -Math.PI / 2;
  let paths = "";
  slices.forEach((s) => {
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    if (frac <= 0) return;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += '<path d="M ' + x0.toFixed(1) + " " + y0.toFixed(1) +
      " A " + r + " " + r + " 0 " + large + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) +
      " L " + xi1.toFixed(1) + " " + yi1.toFixed(1) +
      " A " + inner + " " + inner + " 0 " + large + " 0 " + xi0.toFixed(1) + " " + yi0.toFixed(1) +
      ' Z" fill="' + s.color + '"><title>' + s.label + ": " + formatIDR(s.value) + "</title></path>";
  });
  const pct = Math.round((slices.reduce((s, x) => s + (x.id === "tabungan" ? x.value : 0), 0) / total) * 100);
  return '<svg viewBox="0 0 ' + size + " " + size + '" width="100%" role="img" aria-label="Donat pengeluaran per kategori">' +
    paths +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2b22">Total</text>' +
    '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="13" fill="#5a6b60">' + formatShortIDR(total) + "</text>" +
    "</svg>";
}

function trendChart(rows, width, height) {
  // rows: [{month, income, spent}] — grouped bars, income green, spent amber.
  const max = Math.max.apply(null, rows.map((r) => Math.max(r.income, r.spent))) * 1.08;
  const padL = 46, padB = 26, padT = 8;
  const plotW = width - padL - 8, plotH = height - padT - padB;
  const slot = plotW / rows.length, barW = Math.min(26, (slot - 18) / 2);
  let out = '<svg viewBox="0 0 ' + width + " " + height + '" width="100%" role="img" aria-label="Grafik pemasukan vs pengeluaran 6 bulan">';
  [0.25, 0.5, 0.75, 1].forEach((f) => {
    const y = padT + plotH * (1 - f);
    out += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - 8) + '" y2="' + y.toFixed(1) + '" stroke="#e3ddd0" stroke-width="1"/>';
    out += '<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="10" fill="#7a877e">' +
      formatShortIDR(max * f) + "</text>";
  });
  rows.forEach((r, i) => {
    const x0 = padL + i * slot + (slot - barW * 2 - 4) / 2;
    const hIn = (r.income / max) * plotH, hSp = (r.spent / max) * plotH;
    out += '<rect x="' + x0.toFixed(1) + '" y="' + (padT + plotH - hIn).toFixed(1) + '" width="' + barW + '" height="' + hIn.toFixed(1) + '" rx="3" fill="#2e7d4f"><title>' + r.month + " pemasukan " + formatIDR(r.income) + "</title></rect>";
    out += '<rect x="' + (x0 + barW + 4).toFixed(1) + '" y="' + (padT + plotH - hSp).toFixed(1) + '" width="' + barW + '" height="' + hSp.toFixed(1) + '" rx="3" fill="#d9a441"><title>' + r.month + " pengeluaran " + formatIDR(r.spent) + "</title></rect>";
    out += '<text x="' + (padL + i * slot + slot / 2).toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="11" fill="#5a6b60">' + r.month.split(" ")[0] + "</text>";
  });
  out += "</svg>";
  return out;
}

function budgetBar(actual, budget) {
  // Horizontal progress bar: green while under budget, red once over.
  const pct = budget > 0 ? (actual / budget) * 100 : 0;
  const over = pct > 100;
  const shown = Math.min(pct, 100);
  const color = over ? "#c25454" : (pct > 85 ? "#d9a441" : "#2e7d4f");
  return '<div class="bar" role="img" aria-label="' + Math.round(pct) + '% dari anggaran">' +
    '<div class="bar-fill" style="width:' + shown.toFixed(1) + '%;background:' + color + '"></div></div>' +
    '<div class="bar-label"><span>' + Math.round(pct) + '% terpakai</span>' +
    "<span>" + formatIDR(actual) + " / " + formatIDR(budget) + "</span></div>";
}
