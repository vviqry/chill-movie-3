/*
 * 📄 FILE: Top10Badge.jsx (Lencana "Top 10")
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan badge/lencana "Top 10" di pojok poster film.
 *    Dipakai untuk menandai film yang masuk daftar Top 10 trending.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - MovieRow.jsx → Tampil di poster film yang punya property isTop10 = true.
 *    - DaftarSaya.jsx → Tampil di poster watchlist yang masuk Top 10.
 *    - Di-export melalui Badges/index.js.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - Top10Badge.module.css → Styling badge (warna merah, bentuk kotak).
 *
 * 4. Logika Utama:
 *    Render sebuah <div> berisi teks "Top" dan angka "10" dengan styling khas.
 */
import styles from './Top10Badge.module.css';

const Top10Badge = () => {
  return (
    <div className={styles.badge}>
      <span className={styles.top}>Top</span>
      <span className={styles.number}>10</span>
    </div>
  );
};

export default Top10Badge;
