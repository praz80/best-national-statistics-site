// Angka Indonesia — all datasets shipped with the site.
// Every figure carries its source and year; nothing here is fetched at run time.
// Sources: Badan Pusat Statistik (BPS) and the World Bank, as cited per series.

export const META = {
  siteName: 'Angka Indonesia',
  tagline: 'Statistik nasional Indonesia 2015–2024 — 38 provinsi, 10 tahun, 6 indikator.',
  updated: '26 November 2026',
  coverage: { provinces: 38, years: 10, indicators: 6 },
};

// National yearly series, 2015–2024. Values are the published headline figures.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  population: {
    label: 'Jumlah penduduk',
    unit: 'juta jiwa',
    source: 'BPS, pertengahan tahun',
    values: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 273.8, 275.8, 278.7, 281.6],
    note: '2020 adalah hasil Sensus Penduduk; tahun lain estimasi pertengahan tahun.',
  },
  gdpGrowth: {
    label: 'Pertumbuhan PDB',
    unit: '% per tahun',
    source: 'BPS, rilis 5 Februari 2025',
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
    note: '2020 mencatat kontraksi −2,07% pada pandemi Covid-19.',
  },
  inflation: {
    label: 'Inflasi (Desember, y-on-y)',
    unit: '%',
    source: 'BPS',
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    note: 'Inflasi tahunan diukur Desember terhadap Desember tahun sebelumnya.',
  },
  unemployment: {
    label: 'Pengangguran terbuka (Agustus)',
    unit: '% angkatan kerja',
    source: 'BPS (Sakernas)',
    values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
    note: 'Tingkat Pengangguran Terbuka, Agustus setiap tahun.',
  },
  poverty: {
    label: 'Penduduk miskin (September)',
    unit: '% penduduk',
    source: 'BPS',
    values: [11.13, 10.70, 10.12, 9.66, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
    note: 'September 2024: 8,57% atau 24,06 juta jiwa — terendah sejak 1960.',
  },
  hdi: {
    label: 'Indeks Pembangunan Manusia',
    unit: 'skor 0–100',
    source: 'BPS, rilis 15 November 2024',
    values: [69.55, 70.18, 70.81, 71.39, 71.92, 72.81, 73.16, 73.77, 74.39, 75.02],
    note: '2020–2024 memakai seri revisi BPS; 2015–2019 seri sebelumnya.',
  },
};

// Nominal GDP, Rp triliun (BPS, harga berlaku).
export const GDP_NOMINAL = {
  label: 'PDB nominal',
  unit: 'Rp triliun',
  source: 'BPS',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [15434, 16970, 19588, 20892, 22139],
};

// Quarterly GDP growth 2024 (BPS).
export const GDP_QUARTERLY_2024 = [
  { q: 'Triwulan I', value: 5.11 },
  { q: 'Triwulan II', value: 5.05 },
  { q: 'Triwulan III', value: 4.95 },
  { q: 'Triwulan IV', value: 5.02 },
];

// Largest sectors, share of GDP 2024 (BPS, rounded to whole percent).
export const SECTORS_2024 = [
  { name: 'Industri pengolahan', share: 19 },
  { name: 'Perdagangan', share: 13 },
  { name: 'Pertanian, kehutanan, perikanan', share: 12 },
  { name: 'Konstruksi', share: 10 },
  { name: 'Pertambangan dan penggalian', share: 8 },
  { name: 'Lainnya (11 lapangan usaha)', share: 38 },
];

// Age structure, Sensus Penduduk 2020 (BPS).
export const AGE_2020 = [
  { band: '0–14 tahun', million: 66.19, share: 24.5 },
  { band: '15–64 tahun', million: 188.90, share: 69.9 },
  { band: '65 tahun ke atas', million: 15.11, share: 5.6 },
];

// Headline facts for 2024 (each with source + year).
export const HEADLINES_2024 = [
  { key: 'population', value: '281,6 jt', label: 'Penduduk (pertengahan 2024)', source: 'BPS 2024', delta: '+1,04% dari 2023' },
  { key: 'gdp', value: 'Rp22.139 T', label: 'PDB nominal 2024', source: 'BPS 2024', delta: 'US$4.960 per kapita (Bank Dunia)' },
  { key: 'growth', value: '5,03%', label: 'Pertumbuhan ekonomi 2024', source: 'BPS, rilis 5 Feb 2025', delta: 'Kuartal IV: 5,02%' },
  { key: 'inflation', value: '1,57%', label: 'Inflasi 2024', source: 'BPS, rilis 2 Jan 2025', delta: 'Terendah sejak 2020' },
  { key: 'unemployment', value: '4,91%', label: 'Pengangguran terbuka, Agu 2024', source: 'BPS (Sakernas)', delta: 'Terendah dalam 10 tahun' },
  { key: 'poverty', value: '8,57%', label: 'Penduduk miskin, Sep 2024', source: 'BPS', delta: '24,06 juta jiwa' },
  { key: 'hdi', value: '75,02', label: 'IPM 2024 (kategori tinggi)', source: 'BPS, rilis 15 Nov 2024', delta: '+0,63 poin dari 2023' },
  { key: 'life', value: '74,15 th', label: 'Umur harapan hidup 2024', source: 'BPS (IPM 2024)', delta: 'Naik dari 73,93 th (2023)' },
];

// Human-development components, 2024 (BPS, IPM 2024 release).
export const HDI_COMPONENTS_2024 = [
  { label: 'Umur harapan hidup saat lahir', value: '74,15 tahun', note: 'Dimensi umur panjang dan hidup sehat' },
  { label: 'Harapan lama sekolah', value: '13,21 tahun', note: 'Anak usia sekolah rata-rata berpeluang sekolah setara diploma' },
  { label: 'Rata-rata lama sekolah', value: '8,85 tahun', note: 'Penduduk 25 tahun ke atas, hampir setara 9 tahun' },
  { label: 'Pengeluaran riil per kapita (disesuaikan)', value: 'Rp12,34 juta/tahun', note: 'Dimensi standar hidup layak; naik Rp442 ribu dari 2023' },
];

// Poverty split, September 2024 (BPS).
export const POVERTY_SPLIT_2024 = [
  { area: 'Perkotaan', rate: 6.66 },
  { area: 'Perdesaan', rate: 11.34 },
];
export const POVERTY_LINE_2024 = 'Rp595.242 per kapita per bulan';

// Trade, 2024 (BPS).
export const TRADE_2024 = [
  { label: 'Ekspor', value: 'US$264,70 miliar', source: 'BPS 2024' },
  { label: 'Impor', value: 'US$233,66 miliar', source: 'BPS 2024' },
  { label: 'Neraca perdagangan', value: 'Surplus US$31,04 miliar', source: 'BPS 2024' },
];

// Labour force, August 2024 (BPS, Sakernas): 7,47 million unemployed out of
// a 152,11 million labour force is exactly the 4,91% open unemployment rate.
export const LABOR_2024 = { force: 152.11, unemployed: 7.47, unit: 'juta orang' };

// Provinces: population from Sensus Penduduk 2020 (BPS, juta jiwa),
// IPM 2024 (BPS, via OpenData Aceh). The four newest Papuan provinces show
// their SP2020-area populations; Papua and Papua Barat show post-2022 borders.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatera', capital: 'Banda Aceh', pop: 5.27, ipm: 75.36 },
  { name: 'Sumatera Utara', island: 'Sumatera', capital: 'Medan', pop: 14.80, ipm: 75.76 },
  { name: 'Sumatera Barat', island: 'Sumatera', capital: 'Padang', pop: 5.53, ipm: 76.43 },
  { name: 'Riau', island: 'Sumatera', capital: 'Pekanbaru', pop: 6.39, ipm: 75.67 },
  { name: 'Jambi', island: 'Sumatera', capital: 'Jambi', pop: 3.55, ipm: 74.36 },
  { name: 'Sumatera Selatan', island: 'Sumatera', capital: 'Palembang', pop: 8.47, ipm: 73.84 },
  { name: 'Bengkulu', island: 'Sumatera', capital: 'Bengkulu', pop: 2.01, ipm: 74.91 },
  { name: 'Lampung', island: 'Sumatera', capital: 'Bandar Lampung', pop: 9.00, ipm: 73.13 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', capital: 'Pangkal Pinang', pop: 1.46, ipm: 74.55 },
  { name: 'Kepulauan Riau', island: 'Sumatera', capital: 'Tanjung Pinang', pop: 2.06, ipm: 79.89 },
  { name: 'DKI Jakarta', island: 'Jawa', capital: 'Jakarta', pop: 10.56, ipm: 84.15 },
  { name: 'Jawa Barat', island: 'Jawa', capital: 'Bandung', pop: 48.27, ipm: 74.92 },
  { name: 'Jawa Tengah', island: 'Jawa', capital: 'Semarang', pop: 36.52, ipm: 73.87 },
  { name: 'DI Yogyakarta', island: 'Jawa', capital: 'Yogyakarta', pop: 3.67, ipm: 81.62 },
  { name: 'Jawa Timur', island: 'Jawa', capital: 'Surabaya', pop: 40.67, ipm: 75.35 },
  { name: 'Banten', island: 'Jawa', capital: 'Serang', pop: 11.90, ipm: 76.35 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', capital: 'Denpasar', pop: 4.32, ipm: 78.63 },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', capital: 'Mataram', pop: 5.32, ipm: 73.10 },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', capital: 'Kupang', pop: 5.33, ipm: 69.14 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', capital: 'Pontianak', pop: 5.41, ipm: 71.19 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', capital: 'Palangka Raya', pop: 2.67, ipm: 74.28 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', capital: 'Banjarmasin', pop: 4.07, ipm: 75.19 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', capital: 'Samarinda', pop: 3.77, ipm: 78.79 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', capital: 'Tanjung Selor', pop: 0.70, ipm: 73.41 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', capital: 'Manado', pop: 2.62, ipm: 75.68 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', capital: 'Palu', pop: 2.99, ipm: 72.24 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', capital: 'Makassar', pop: 9.07, ipm: 75.18 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', capital: 'Kendari', pop: 2.62, ipm: 73.62 },
  { name: 'Gorontalo', island: 'Sulawesi', capital: 'Gorontalo', pop: 1.19, ipm: 72.01 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', capital: 'Mamuju', pop: 1.42, ipm: 70.46 },
  { name: 'Maluku', island: 'Maluku', capital: 'Ambon', pop: 1.85, ipm: 73.40 },
  { name: 'Maluku Utara', island: 'Maluku', capital: 'Sofifi', pop: 1.28, ipm: 71.84 },
  { name: 'Papua Barat', island: 'Papua', capital: 'Manokwari', pop: 0.54, ipm: 67.69 },
  { name: 'Papua Barat Daya', island: 'Papua', capital: 'Sorong', pop: 0.59, ipm: 69.65 },
  { name: 'Papua Selatan', island: 'Papua', capital: 'Merauke', pop: 0.52, ipm: 68.86 },
  { name: 'Papua', island: 'Papua', capital: 'Jayapura', pop: 1.06, ipm: 73.83 },
  { name: 'Papua Tengah', island: 'Papua', capital: 'Nabire', pop: 1.35, ipm: 60.25 },
  { name: 'Papua Pegunungan', island: 'Papua', capital: 'Wamena', pop: 1.39, ipm: 54.43 },
];

export const CENSUS_2020_TOTAL = 270.20; // juta jiwa, Sensus Penduduk 2020 (BPS)

// Source register for the Sources page.
export const SOURCE_REGISTER = [
  { dataset: 'Jumlah penduduk 2015–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Estimasi pertengahan tahun; 2020 dari Sensus Penduduk', link: 'bps.go.id' },
  { dataset: 'Pertumbuhan PDB 2015–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Rilis 5 Februari 2025; triwulanan 2024 dari rilis BPS', link: 'bps.go.id' },
  { dataset: 'PDB nominal 2020–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Harga berlaku, triliun rupiah', link: 'bps.go.id' },
  { dataset: 'Inflasi 2015–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Inflasi Desember (year-on-year)', link: 'bps.go.id' },
  { dataset: 'Pengangguran terbuka 2015–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Survei Angkatan Kerja Nasional (Sakernas), Agustus', link: 'bps.go.id' },
  { dataset: 'Kemiskinan 2015–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'September; garis kemiskinan Rp595.242/kapita/bulan (Sep 2024)', link: 'bps.go.id' },
  { dataset: 'IPM nasional 2015–2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Rilis 15 November 2024; seri 2020–2024 direvisi BPS', link: 'bps.go.id' },
  { dataset: 'IPM 38 provinsi 2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Disalurkan via OpenData Aceh; median provinsi 74,08', link: 'data.acehprov.go.id' },
  { dataset: 'Penduduk 38 provinsi (SP2020)', source: 'Badan Pusat Statistik (BPS)', detail: 'Sensus Penduduk 2020; empat provinsi Papua baru memakai angka wilayah SP2020', link: 'bps.go.id' },
  { dataset: 'Struktur umur 2020', source: 'Badan Pusat Statistik (BPS)', detail: 'Sensus Penduduk 2020', link: 'bps.go.id' },
  { dataset: 'PDB per kapita US$4.960', source: 'Bank Dunia (World Bank)', detail: 'GDP per capita, current US$, 2024', link: 'data.worldbank.org' },
  { dataset: 'Ekspor, impor, neraca dagang 2024', source: 'Badan Pusat Statistik (BPS)', detail: 'Statistik perdagangan luar negeri 2024', link: 'bps.go.id' },
];
