/* Vitaloka — konfigurasi frontend.
 * Satu-satunya berkas yang perlu diubah setelah backend Apps Script di-deploy.
 *
 * MODE DEMO (bawaan paket ini): USE_MOCK true → data contoh dibuat di peramban,
 * tanpa server. Cocok untuk pratinjau dan halaman portofolio.
 *
 * MODE LIVE: isi GAS_API_URL dengan URL Web App yang berakhiran /exec,
 * lalu ubah USE_MOCK dan FALLBACK_MOCK menjadi false.
 *
 * URL /exec bukan rahasia — keamanan dijaga token sesi dan pemeriksaan peran
 * di server. Jangan pernah menaruh token, sandi, atau ID spreadsheet di sini.
 */
window.CONFIG = {
  GAS_API_URL: "",          // contoh: "https://script.google.com/macros/s/AKfycb.../exec"
  USE_MOCK: true,           // true = mode demo di peramban · false = pakai server
  FALLBACK_MOCK: true,      // produksi: false
  DEMO_LATENSI_MS: 140
};
