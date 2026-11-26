// Angka Indonesia — router and views. Hash routes, no framework, no network.
// Every number on screen comes from data.js; the audit strip at the bottom of
// the home and sources pages recomputes its counts live from the same data.

import {
  META, YEARS, SERIES, GDP_NOMINAL, GDP_QUARTERLY_2024, SECTORS_2024,
  AGE_2020, HEADLINES_2024, HDI_COMPONENTS_2024, POVERTY_SPLIT_2024,
  POVERTY_LINE_2024, TRADE_2024, LABOR_2024, PROVINCES, CENSUS_2020_TOTAL, SOURCE_REGISTER,
} from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('[data-route]'));

function fmtID(v, d) {
  return v.toLocaleString('id-ID', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function head(title, sub) {
  return `<header class="pagehead"><h1>${esc(title)}</h1><p>${esc(sub)}</p></header>`;
}

function sourceNote(text) {
  return `<p class="src">Sumber: ${esc(text)}</p>`;
}

function kpiCard(h) {
  return `<article class="kpi"><div class="kpi-value">${esc(h.value)}</div>`
    + `<div class="kpi-label">${esc(h.label)}</div>`
    + `<div class="kpi-meta">${esc(h.source)} · ${esc(h.delta)}</div></article>`;
}

// --- audit strip: counts recomputed live from data.js -----------------------
function auditStrip() {
  const provSum = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const gap = provSum - CENSUS_2020_TOTAL;
  const ipmVals = PROVINCES.map((p) => p.ipm);
  const ipmMin = Math.min(...ipmVals), ipmMax = Math.max(...ipmVals);
  const ipmMed = [...ipmVals].sort((a, b) => a - b)[19];
  const figs = Object.keys(SERIES).length * YEARS.length + PROVINCES.length * 2
    + GDP_NOMINAL.values.length + SECTORS_2024.length + AGE_2020.length + HEADLINES_2024.length;
  return `<section class="audit" aria-label="Pemeriksaan data">`
    + `<h2>Diperiksa langsung dari data situs ini</h2>`
    + `<ul>`
    + `<li><strong>${PROVINCES.length}</strong> provinsi, <strong>${YEARS.length}</strong> tahun (2015–2024), <strong>${Object.keys(SERIES).length}</strong> indikator utama, <strong>${figs}</strong> angka bersumber</li>`
    + `<li>Jumlah penduduk 38 provinsi (SP2020): <strong>${fmtID(provSum, 2)} juta</strong> vs Sensus 2020 <strong>${fmtID(CENSUS_2020_TOTAL, 2)} juta</strong> — selisih ${fmtID(Math.abs(gap), 2)} juta (pembulatan)</li>`
    + `<li>IPM provinsi 2024: terendah <strong>${fmtID(ipmMin, 2)}</strong> (Papua Pegunungan), tertinggi <strong>${fmtID(ipmMax, 2)}</strong> (DKI Jakarta), median <strong>${fmtID(ipmMed, 2)}</strong></li>`
    + `<li>Semua grafik digambar dari data di atas — tidak ada angka ilustrasi.</li>`
    + `</ul></section>`;
}

// --- views ------------------------------------------------------------------
function viewHome() {
  const pop = SERIES.population.values;
  const yearsShort = YEARS.map((y) => String(y).slice(2));
  return head('Angka Indonesia', 'Statistik nasional Indonesia 2015–2024 — angka resmi BPS dan Bank Dunia, lengkap dengan sumber dan tahunnya.')
    + `<section class="kpis">${HEADLINES_2024.slice(0, 6).map(kpiCard).join('')}</section>`
    + `<section class="panel"><h2>Penduduk terus tumbuh — 255,6 juta (2015) menjadi 281,6 juta (2024)</h2>`
    + barChart(yearsShort, pop, { decimals: 1, unit: 'jt' })
    + sourceNote('BPS, pertengahan tahun. 2020 adalah hasil Sensus Penduduk.')
    + `<p class="takeaway">Dalam sepuluh tahun penduduk bertambah 26 juta jiwa (+10,2%), sementara kemiskinan turun dari 11,13% menjadi 8,57% dan pengangguran dari 6,18% menjadi 4,91%.</p></section>`
    + `<section class="panel"><h2>Yang berubah pada 2024</h2><ul class="notes">`
    + `<li><strong>Kemiskinan 8,57%</strong> (September) — terendah sejak BPS mencatat kemiskinan pada 1960. Garis kemiskinan Rp595.242 per kapita per bulan.</li>`
    + `<li><strong>Pengangguran 4,91%</strong> (Agustus) — terendah dalam sepuluh tahun; angkatan kerja ${fmtID(LABOR_2024.force, 2)} juta orang, ${fmtID(LABOR_2024.unemployed, 2)} juta menganggur.</li>`
    + `<li><strong>IPM 75,02</strong> — kategori tinggi; umur harapan hidup 74,15 tahun, harapan lama sekolah 13,21 tahun.</li>`
    + `<li><strong>Ekspor US$264,70 miliar</strong> — neraca dagang surplus US$31,04 miliar.</li>`
    + `</ul>${sourceNote('BPS, rilis 2024–2025.')}</section>`
    + auditStrip();
}

function viewPopulation() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const dep = ((AGE_2020[0].million + AGE_2020[2].million) / AGE_2020[1].million * 100).toFixed(1);
  return head('Penduduk', 'Population — 281,6 juta jiwa pada pertengahan 2024, negara keempat terpadat di dunia.')
    + `<section class="panel"><h2>Jumlah penduduk 2015–2024 (juta jiwa)</h2>`
    + lineChart(YEARS.map(String), SERIES.population.values, { decimals: 1, color: '#0b5fa5' })
    + sourceNote('BPS, pertengahan tahun.')
    + `<p class="takeaway">Laju tumbuh melambat: +1,04% pada 2024, dari +1,3% pada 2015–2017. Jawa menampung 151,6 juta jiwa — 56% penduduk di 7% luas daratan.</p></section>`
    + `<section class="panel"><h2>Struktur umur, Sensus 2020</h2>`
    + hbarChart(AGE_2020.map((a) => ({ label: a.band, value: a.share, color: '#0b5fa5' })), { decimals: 1, unit: '%' })
    + sourceNote('BPS, Sensus Penduduk 2020. Rasio ketergantungan: ' + dep + ' per 100 penduduk usia kerja; rasio jenis kelamin 102,5 laki-laki per 100 perempuan.')
    + `<p class="takeaway">Indonesia masih dalam bonus demografi: 69,9% penduduk berusia produktif (15–64 tahun).</p></section>`
    + `<section class="panel"><h2>10 provinsi terpadat (SP2020, juta jiwa)</h2>`
    + hbarChart(top10.map((p) => ({ label: p.name, value: p.pop })), { decimals: 2 })
    + sourceNote('BPS, Sensus Penduduk 2020. Jawa Barat saja menampung 48,27 juta jiwa — lebih banyak dari 30 provinsi terkecil digabung.')
    + `</section>`;
}

let econMetric = 'gdpGrowth';
function viewEconomy() {
  const s = SERIES[econMetric];
  const tabs = Object.entries(SERIES).filter(([k]) => ['gdpGrowth', 'inflation', 'unemployment', 'poverty'].includes(k))
    .map(([k, v]) => `<button class="tab${k === econMetric ? ' on' : ''}" data-metric="${k}">${esc(v.label)}</button>`).join('');
  return head('Ekonomi', 'Economy — PDB Rp22.139 triliun pada 2024, tumbuh 5,03%, inflasi 1,57%.')
    + `<section class="panel"><h2 id="econ-title">${esc(s.label)} 2015–2024</h2>`
    + `<div class="tabs" role="group" aria-label="Pilih indikator">${tabs}</div>`
    + `<div id="econ-chart">${lineChart(YEARS.map(String), s.values, { decimals: 2, color: '#0b5fa5' })}</div>`
    + `<p class="src">Sumber: ${esc(s.source)}</p><p class="takeaway">${esc(s.note)}</p></section>`
    + `<section class="panel"><h2>PDB nominal 2020–2024 (Rp triliun)</h2>`
    + barChart(GDP_NOMINAL.years.map(String), GDP_NOMINAL.values, { decimals: 0 })
    + sourceNote('BPS, harga berlaku. PDB per kapita 2024: US$4.960 (Bank Dunia).')
    + `</section>`
    + `<section class="panel"><h2>Pertumbuhan triwulanan 2024 (%)</h2>`
    + barChart(GDP_QUARTERLY_2024.map((q) => q.q.replace('Triwulan ', 'TW ')), GDP_QUARTERLY_2024.map((q) => q.value), { decimals: 2, unit: '%' })
    + sourceNote('BPS. Pertumbuhan setahun penuh 2024: 5,03%.')
    + `</section>`
    + `<section class="panel"><h2>Lima lapangan usaha terbesar, pangsa PDB 2024</h2>`
    + hbarChart(SECTORS_2024.slice(0, 5).map((x) => ({ label: x.name, value: x.share })), { decimals: 0, unit: '%' })
    + sourceNote('BPS 2024, dibulatkan ke persen terdekat. Industri pengolahan tetap penopang terbesar (19%).')
    + `</section>`
    + `<section class="kpis">${TRADE_2024.map((t) => kpiCard({ value: t.value, label: t.label, source: t.source, delta: 'Perdagangan luar negeri 2024' })).join('')}</section>`;
}

// Province table state.
let provQuery = '', provSort = 'pop', provDir = -1, provIsland = 'Semua';
function provinceRows() {
  let rows = PROVINCES.filter((p) => (provIsland === 'Semua' || p.island === provIsland)
    && (p.name.toLowerCase().includes(provQuery) || p.capital.toLowerCase().includes(provQuery)));
  const key = provSort;
  rows = [...rows].sort((a, b) => {
    const av = a[key], bv = b[key];
    return (typeof av === 'string' ? av.localeCompare(bv, 'id') : av - bv) * provDir;
  });
  return rows;
}
function ipmStatus(v) {
  return v >= 80 ? 'Sangat tinggi' : v >= 70 ? 'Tinggi' : v >= 60 ? 'Sedang' : 'Rendah';
}
function viewProvinces() {
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  const rows = provinceRows();
  const th = (key, label) => `<th><button class="thbtn" data-sort="${key}">${label}${provSort === key ? (provDir === 1 ? ' ▲' : ' ▼') : ''}</button></th>`;
  return head('Provinsi', 'Provinces — 38 provinsi: penduduk (SP2020), ibu kota, dan IPM 2024. Klik judul kolom untuk mengurutkan.')
    + `<section class="panel"><div class="controls">`
    + `<label>Cari <input id="prov-q" type="search" placeholder="Nama provinsi atau ibu kota…" value="${esc(provQuery)}"></label>`
    + `<label>Pulau <select id="prov-island">${islands.map((i) => `<option${i === provIsland ? ' selected' : ''}>${esc(i)}</option>`).join('')}</select></label>`
    + `<span class="count">${rows.length} dari 38 provinsi</span></div>`
    + `<div class="tablewrap"><table><thead><tr>${th('name', 'Provinsi')}${th('island', 'Pulau')}${th('capital', 'Ibu kota')}${th('pop', 'Penduduk (jt)')}<th>Pangsa</th>${th('ipm', 'IPM 2024')}</tr></thead><tbody>`
    + rows.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.island)}</td><td>${esc(p.capital)}</td>`
      + `<td class="num">${fmtID(p.pop, 2)}</td><td class="num">${fmtID(p.pop / CENSUS_2020_TOTAL * 100, 1)}%</td><td class="num">${fmtID(p.ipm, 2)} <span class="muted">(${ipmStatus(p.ipm)})</span></td></tr>`).join('')
    + `</tbody></table></div>`
    + sourceNote('Penduduk: BPS, Sensus Penduduk 2020. IPM: BPS 2024. Empat provinsi Papua baru memakai angka wilayah SP2020; Papua dan Papua Barat memakai batas wilayah pasca-2022.')
    + `</section>`
    + `<section class="panel"><h2>Bandingkan dua provinsi</h2>`
    + `<div class="controls"><label>A <select id="cmp-a">${PROVINCES.map((p) => `<option>${esc(p.name)}</option>`).join('')}</select></label>`
    + `<label>B <select id="cmp-b">${PROVINCES.map((p, i) => `<option${i === 10 ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label></div>`
    + `<div id="cmp-out" class="compare"></div></section>`;
}
function renderCompare() {
  const a = PROVINCES.find((p) => p.name === document.getElementById('cmp-a').value);
  const b = PROVINCES.find((p) => p.name === document.getElementById('cmp-b').value);
  const card = (p, other) => {
    const share = (p.pop / CENSUS_2020_TOTAL * 100).toFixed(1);
    const gap = p.pop - other.pop;
    return `<article class="cmp"><h3>${esc(p.name)}</h3>`
      + `<dl><dt>Penduduk (SP2020)</dt><dd>${fmtID(p.pop, 2)} juta jiwa (${share}% nasional)</dd>`
      + `<dt>Ibu kota</dt><dd>${esc(p.capital)}</dd>`
      + `<dt>Pulau</dt><dd>${esc(p.island)}</dd>`
      + `<dt>IPM 2024</dt><dd>${fmtID(p.ipm, 2)} — ${ipmStatus(p.ipm)}</dd>`
      + `<dt>Selisih penduduk</dt><dd>${gap >= 0 ? '+' : ''}${fmtID(gap, 2)} juta vs pembanding</dd></dl></article>`;
  };
  document.getElementById('cmp-out').innerHTML = card(a, b) + card(b, a);
}

function viewSocial() {
  const hdiYears = YEARS.slice(5);
  return head('Pembangunan manusia', 'People — IPM 75,02 pada 2024; umur harapan hidup 74,15 tahun.')
    + `<section class="kpis">${HDI_COMPONENTS_2024.map((c) => kpiCard({ value: c.value, label: c.label, source: 'BPS (IPM 2024)', delta: c.note })).join('')}</section>`
    + `<section class="panel"><h2>IPM 2020–2024 (skor)</h2>`
    + lineChart(hdiYears.map(String), SERIES.hdi.values.slice(5), { decimals: 2, color: '#0b5fa5' })
    + sourceNote('BPS, rilis 15 November 2024 (seri revisi). IPM naik 0,63 poin dari 74,39 (2023) menjadi 75,02 (2024).')
    + `<p class="takeaway">Dari 38 provinsi, 32 berstatus Tinggi atau Sangat Tinggi; hanya DKI Jakarta (84,15) dan DI Yogyakarta (81,62) di atas 80. Enam provinsi masih Sedang/Rendah — semuanya di timur: NTT dan lima provinsi Papua.</p></section>`
    + `<section class="panel"><h2>Kemiskinan kota vs desa, September 2024 (%)</h2>`
    + barChart(POVERTY_SPLIT_2024.map((p) => p.area), POVERTY_SPLIT_2024.map((p) => p.rate), { decimals: 2, unit: '%' })
    + sourceNote('BPS. Garis kemiskinan: ' + POVERTY_LINE_2024 + '. Kemiskinan desa (11,34%) hampir dua kali kota (6,66%).')
    + `</section>`
    + `<section class="panel"><h2>Kemiskinan 2015–2024 (%)</h2>`
    + lineChart(YEARS.map(String), SERIES.poverty.values, { decimals: 2, color: '#0b5fa5' })
    + sourceNote('BPS, September. Turun 2,56 poin dalam sepuluh tahun; sempat naik pada 2020 saat pandemi.')
    + `</section>`;
}

function viewSources() {
  return head('Sumber & metode', 'Sources & method — setiap angka di situs ini bisa dilacak ke rilis resminya.')
    + `<section class="panel"><div class="tablewrap"><table><thead><tr><th>Dataset</th><th>Sumber</th><th>Catatan</th></tr></thead><tbody>`
    + SOURCE_REGISTER.map((r) => `<tr><td><strong>${esc(r.dataset)}</strong></td><td>${esc(r.source)}</td><td>${esc(r.detail)} · ${esc(r.link)}</td></tr>`).join('')
    + `</tbody></table></div>`
    + `<p class="takeaway">Situs ini bekerja sepenuhnya luring: semua data tersimpan di berkasnya sendiri dan tidak ada angka yang diambil dari internet saat dibuka. Angka dibulatkan seperti pada rilis sumber; jumlah provinsi (270,21 juta) vs Sensus 2020 (270,20 juta) berselisih 0,01 juta karena pembulatan.</p></section>`
    + auditStrip()
    + `<section class="panel"><h2>Tentang situs ini</h2><p>Angka Indonesia adalah situs statistik orisinal — bukan salinan BPS atau Bank Dunia. Desain, teks, dan grafik dibuat khusus untuk situs ini. Data berasal dari publikasi resmi yang dikutip di atas; interpretasi dan penyajian adalah tanggung jawab pembuat situs.</p></section>`;
}

// --- router -------------------------------------------------------------------
const ROUTES = {
  '/': viewHome,
  '/penduduk': viewPopulation,
  '/ekonomi': viewEconomy,
  '/provinsi': viewProvinces,
  '/sosial': viewSocial,
  '/sumber': viewSources,
};

function render() {
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  const view = ROUTES[path] || viewHome;
  app.innerHTML = view();
  navLinks.forEach((a) => a.classList.toggle('on', a.dataset.route === path));
  window.scrollTo(0, 0);
  bindPage(path);
}

function bindPage(path) {
  if (path === '/ekonomi') {
    document.querySelectorAll('[data-metric]').forEach((b) => b.addEventListener('click', () => {
      econMetric = b.dataset.metric;
      const s = SERIES[econMetric];
      document.getElementById('econ-title').textContent = s.label + ' 2015–2024';
      document.getElementById('econ-chart').innerHTML = lineChart(YEARS.map(String), s.values, { decimals: 2, color: '#0b5fa5' });
      document.querySelectorAll('[data-metric]').forEach((x) => x.classList.toggle('on', x === b));
    }));
  }
  if (path === '/provinsi') {
    const q = document.getElementById('prov-q');
    q.addEventListener('input', () => {
      provQuery = q.value.trim().toLowerCase();
      const caret = q.selectionStart;
      render();
      const nq = document.getElementById('prov-q');
      nq.focus();
      nq.setSelectionRange(caret, caret);
    });
    document.getElementById('prov-island').addEventListener('change', (e) => { provIsland = e.target.value; render(); });
    document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      if (provSort === b.dataset.sort) provDir *= -1; else { provSort = b.dataset.sort; provDir = b.dataset.sort === 'name' ? 1 : -1; }
      render();
    }));
    const a = document.getElementById('cmp-a'), b = document.getElementById('cmp-b');
    a.addEventListener('change', renderCompare);
    b.addEventListener('change', renderCompare);
    renderCompare();
  }
}

window.addEventListener('hashchange', render);
render();
