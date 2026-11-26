// data.js — figures for Dompet Keluarga (Keluarga Arunika, November 2026).
// All amounts are Indonesian rupiah (IDR). Every total the site shows is
// computed from these rows, so the dashboard, budget bars and reports agree.

const HOUSEHOLD = {
  name: "Keluarga Arunika",
  members: "Ayah, Ibu & 1 anak",
  currency: "IDR",
  monthLabel: "November 2026",
};

const INCOME_SOURCES = [
  { source: "Gaji bulanan", amount: 10000000 },
  { source: "Usaha sampingan", amount: 2500000 },
];

const CATEGORIES = [
  { id: "belanja",    name: "Belanja Harian",      budget: 3000000, color: "#2e7d4f", icon: "🛒" },
  { id: "transport",  name: "Transport",           budget: 1200000, color: "#b7791f", icon: "🛵" },
  { id: "tagihan",    name: "Tagihan & Utilitas",  budget: 1800000, color: "#4a6fa5", icon: "💡" },
  { id: "pendidikan", name: "Pendidikan Anak",     budget: 1500000, color: "#7c4a9e", icon: "🎒" },
  { id: "kesehatan",  name: "Kesehatan",           budget: 800000,  color: "#c25454", icon: "💊" },
  { id: "hiburan",    name: "Hiburan",             budget: 600000,  color: "#3d8f8a", icon: "🎬" },
  { id: "tabungan",   name: "Tabungan",            budget: 2000000, color: "#1d5c3f", icon: "🐖" },
];

const GOALS = [
  {
    id: "darurat",
    name: "Dana Darurat",
    target: 15000000,
    saved: 9400000,
    note: "Target 6x pengeluaran pokok — untuk keadaan tak terduga.",
    deadline: "Juni 2027",
  },
  {
    id: "liburan",
    name: "Liburan Keluarga",
    target: 6000000,
    saved: 3850000,
    note: "Liburan ke pantai akhir tahun bersama anak.",
    deadline: "Desember 2026",
  },
];

// Monthly income vs spending, Jun–Nov 2026 (income is the same every month).
const TREND = [
  { month: "Jun 2026", income: 12500000, spent: 10240000 },
  { month: "Jul 2026", income: 12500000, spent: 10580000 },
  { month: "Agu 2026", income: 12500000, spent: 9980000 },
  { month: "Sep 2026", income: 12500000, spent: 10310000 },
  { month: "Okt 2026", income: 12500000, spent: 9345000 },
  { month: "Nov 2026", income: 12500000, spent: 10770000 },
];

// date is ISO (YYYY-MM-DD); amount is always positive; tabungan rows are
// transfers into the savings goals, counted as money set aside.
const TRANSACTIONS = [
  // ---- November 2026 (38 rows) ----
  { date: "2026-11-01", merchant: "Pasar Tradisional Cikarang", category: "belanja", amount: 185000 },
  { date: "2026-11-01", merchant: "Transfer — Dana Darurat", category: "tabungan", amount: 1200000 },
  { date: "2026-11-01", merchant: "Transfer — Liburan Keluarga", category: "tabungan", amount: 800000 },
  { date: "2026-11-02", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-11-03", merchant: "Supermarket — Belanja Bulanan", category: "belanja", amount: 520000 },
  { date: "2026-11-03", merchant: "SPP Sekolah Anak", category: "pendidikan", amount: 850000 },
  { date: "2026-11-04", merchant: "PLN — Listrik", category: "tagihan", amount: 420000 },
  { date: "2026-11-05", merchant: "IndiHome — Internet", category: "tagihan", amount: 350000 },
  { date: "2026-11-06", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-11-06", merchant: "Apotek — Obat & Vitamin", category: "kesehatan", amount: 145000 },
  { date: "2026-11-07", merchant: "Supermarket — Mingguan", category: "belanja", amount: 485000 },
  { date: "2026-11-07", merchant: "Toko Buku — Alat Tulis", category: "pendidikan", amount: 210000 },
  { date: "2026-11-08", merchant: "PDAM — Air", category: "tagihan", amount: 180000 },
  { date: "2026-11-08", merchant: "Bioskop — Nonton Keluarga", category: "hiburan", amount: 180000 },
  { date: "2026-11-09", merchant: "Tol & Parkir", category: "transport", amount: 85000 },
  { date: "2026-11-10", merchant: "Pasar Tradisional Cikarang", category: "belanja", amount: 210000 },
  { date: "2026-11-11", merchant: "Agen LPG — Gas", category: "tagihan", amount: 120000 },
  { date: "2026-11-12", merchant: "Ojek Online", category: "transport", amount: 120000 },
  { date: "2026-11-12", merchant: "Les Matematika Anak", category: "pendidikan", amount: 250000 },
  { date: "2026-11-13", merchant: "Supermarket — Mingguan", category: "belanja", amount: 545000 },
  { date: "2026-11-14", merchant: "Pulsa & Paket Data", category: "tagihan", amount: 150000 },
  { date: "2026-11-14", merchant: "Restoran — Makan di Luar", category: "hiburan", amount: 285000 },
  { date: "2026-11-15", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-11-15", merchant: "Klinik Gigi — Periksa Anak", category: "kesehatan", amount: 320000 },
  { date: "2026-11-16", merchant: "Air Minum Galon", category: "tagihan", amount: 180000 },
  { date: "2026-11-18", merchant: "Bengkel Motor — Servis", category: "transport", amount: 275000 },
  { date: "2026-11-19", merchant: "Supermarket — Mingguan", category: "belanja", amount: 490000 },
  { date: "2026-11-19", merchant: "Seragam & Sepatu Sekolah", category: "pendidikan", amount: 170000 },
  { date: "2026-11-20", merchant: "PLN — Token Listrik", category: "tagihan", amount: 270000 },
  { date: "2026-11-21", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-11-21", merchant: "Langganan Streaming", category: "hiburan", amount: 65000 },
  { date: "2026-11-22", merchant: "Pasar Tradisional Cikarang", category: "belanja", amount: 175000 },
  { date: "2026-11-23", merchant: "Toko Mainan — Mainan Anak", category: "hiburan", amount: 205000 },
  { date: "2026-11-24", merchant: "Apotek — Vitamin Keluarga", category: "kesehatan", amount: 175000 },
  { date: "2026-11-25", merchant: "Supermarket — Mingguan", category: "belanja", amount: 235000 },
  { date: "2026-11-25", merchant: "Iuran RT & Kebersihan", category: "tagihan", amount: 100000 },
  { date: "2026-11-26", merchant: "Ojek Online", category: "transport", amount: 70000 },
  { date: "2026-11-27", merchant: "Langganan TV Kabel", category: "tagihan", amount: 150000 },

  // ---- Oktober 2026 (30 rows, so the month selector shows a real second month) ----
  { date: "2026-10-01", merchant: "Transfer — Dana Darurat", category: "tabungan", amount: 1200000 },
  { date: "2026-10-01", merchant: "Transfer — Liburan Keluarga", category: "tabungan", amount: 800000 },
  { date: "2026-10-02", merchant: "Supermarket — Belanja Bulanan", category: "belanja", amount: 480000 },
  { date: "2026-10-03", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-10-03", merchant: "SPP Sekolah Anak", category: "pendidikan", amount: 850000 },
  { date: "2026-10-04", merchant: "PLN — Listrik", category: "tagihan", amount: 460000 },
  { date: "2026-10-05", merchant: "Pasar Tradisional Cikarang", category: "belanja", amount: 195000 },
  { date: "2026-10-06", merchant: "IndiHome — Internet", category: "tagihan", amount: 350000 },
  { date: "2026-10-07", merchant: "Apotek — Obat", category: "kesehatan", amount: 130000 },
  { date: "2026-10-08", merchant: "PDAM — Air", category: "tagihan", amount: 175000 },
  { date: "2026-10-09", merchant: "Supermarket — Mingguan", category: "belanja", amount: 510000 },
  { date: "2026-10-10", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-10-10", merchant: "Les Matematika Anak", category: "pendidikan", amount: 250000 },
  { date: "2026-10-11", merchant: "Restoran — Makan di Luar", category: "hiburan", amount: 240000 },
  { date: "2026-10-12", merchant: "Agen LPG — Gas", category: "tagihan", amount: 120000 },
  { date: "2026-10-14", merchant: "Pasar Tradisional Cikarang", category: "belanja", amount: 225000 },
  { date: "2026-10-15", merchant: "Pulsa & Paket Data", category: "tagihan", amount: 140000 },
  { date: "2026-10-16", merchant: "Toko Buku — Alat Tulis", category: "pendidikan", amount: 150000 },
  { date: "2026-10-17", merchant: "Bengkel Motor — Servis", category: "transport", amount: 310000 },
  { date: "2026-10-18", merchant: "Supermarket — Mingguan", category: "belanja", amount: 465000 },
  { date: "2026-10-18", merchant: "Bioskop — Nonton Keluarga", category: "hiburan", amount: 150000 },
  { date: "2026-10-20", merchant: "PLN — Token Listrik", category: "tagihan", amount: 265000 },
  { date: "2026-10-21", merchant: "Apotek — Vitamin Keluarga", category: "kesehatan", amount: 160000 },
  { date: "2026-10-22", merchant: "Pasar Tradisional Cikarang", category: "belanja", amount: 210000 },
  { date: "2026-10-24", merchant: "SPBU Pertamina — Bensin", category: "transport", amount: 150000 },
  { date: "2026-10-25", merchant: "Iuran RT & Kebersihan", category: "tagihan", amount: 100000 },
  { date: "2026-10-25", merchant: "Langganan Streaming", category: "hiburan", amount: 65000 },
  { date: "2026-10-27", merchant: "Supermarket — Mingguan", category: "belanja", amount: 525000 },
  { date: "2026-10-28", merchant: "Ojek Online", category: "transport", amount: 220000 },
  { date: "2026-10-28", merchant: "Langganan TV Kabel", category: "tagihan", amount: 150000 },
];

// ---- formatting helpers shared by every view ----
function formatIDR(n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
}

function formatShortIDR(n) {
  if (n >= 1000000) return "Rp" + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
  if (n >= 1000) return "Rp" + Math.round(n / 1000) + " rb";
  return formatIDR(n);
}

function formatDateID(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function monthKey(iso) {
  return iso.slice(0, 7); // "2026-11"
}

function monthLabelID(key) {
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli",
    "Agustus", "September", "Oktober", "November", "Desember"];
  const parts = key.split("-");
  return months[Number(parts[1]) - 1] + " " + parts[0];
}
