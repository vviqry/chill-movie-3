/*
 * 📄 FILE: EpisodeBadge.jsx (Lencana "Episode Baru")
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan label/badge kecil bertuliskan "Episode Baru" di pojok poster film.
 *    Dipakai untuk menandai film/series yang punya episode terbaru.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - MovieRow.jsx → Tampil di poster film yang punya property isNewEpisode = true.
 *    - DaftarSaya.jsx → Tampil di poster watchlist yang punya episode baru.
 *    - Di-export melalui Badges/index.js.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - EpisodeBadge.module.css → Styling badge (warna, ukuran, posisi).
 *
 * 4. Logika Utama:
 *    Render satu <span> dengan teks "Episode Baru" dan styling badge hijau.
 */
import styles from './EpisodeBadge.module.css';

const EpisodeBadge = () => {
  return (
    <span className={styles.badge}>Episode Baru</span>
  );
};

export default EpisodeBadge;
