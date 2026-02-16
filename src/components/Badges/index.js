/*
 * 📄 FILE: Badges/index.js (Barrel Export untuk Badge)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    File ini adalah "pintu gerbang" folder Badges. Tugasnya cuma
 *    mengumpulkan dan meng-export semua komponen badge dari satu tempat,
 *    supaya file lain bisa import dengan mudah:
 *    import { EpisodeBadge, Top10Badge } from '../Badges'
 *    (tanpa harus tulis path lengkap ke masing-masing file).
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - MovieRow.jsx, DaftarSaya.jsx → Import EpisodeBadge dan Top10Badge dari sini.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - EpisodeBadge.jsx → Re-export komponen badge "Episode Baru".
 *    - Top10Badge.jsx → Re-export komponen badge "Top 10".
 *
 * 4. Logika Utama:
 *    Re-export EpisodeBadge dan Top10Badge supaya bisa diimport dari satu lokasi.
 */
export { default as EpisodeBadge } from './EpisodeBadge';
export { default as Top10Badge } from './Top10Badge';
