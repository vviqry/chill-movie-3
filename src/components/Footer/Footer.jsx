/*
 * 📄 FILE: Footer.jsx (Komponen Bagian Bawah Halaman)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan bagian paling bawah halaman. Berisi logo Chill,
 *    copyright, daftar link genre film, dan link bantuan (FAQ, Kontak, dll).
 *    Di mobile, daftar link bisa dibuka/tutup (accordion).
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Home.jsx, DaftarSaya.jsx → Dipasang di paling bawah halaman.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - ChillLogo → Logo "CHILL" di bagian kiri footer.
 *    - Footer.module.css → Styling footer (layout, warna, responsive).
 *
 * 4. Logika Utama:
 *    Render footer 2 kolom: kiri (logo + copyright), kanan (Genre + Bantuan) →
 *    daftar Genre dan Bantuan bisa di-toggle buka/tutup (accordion) →
 *    link Genre ditampilkan dalam grid 2 kolom.
 */
import { useState } from 'react';
import styles from './Footer.module.css';
import ChillLogo from '../ChillLogo/ChillLogo';

const genreLinks = [
  "Aksi", "Anak-anak", "Anime", "Britania", "Drama", 
  "Fantasi Ilmiah & Fantasi", "Kejahatan", "KDrama", 
  "Komedi", "Petualangan", "Perang", "Romantis", 
  "Sains & Alam", "Thriller"
];

const bantuanLinks = ["FAQ", "Kontak Kami", "Privasi", "Syarat & Ketentuan"];

const Footer = () => {
  const [isGenreOpen, setIsGenreOpen] = useState(false);
  const [isBantuanOpen, setIsBantuanOpen] = useState(false);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <ChillLogo size="small" />
          <p className={styles.copyright}>@2023 Chill All Rights Reserved.</p>
        </div>

        <div className={styles.rightSection}>
          <div className={styles.linkSection}>
            <button 
              className={styles.sectionHeader}
              onClick={() => setIsGenreOpen(!isGenreOpen)}
            >
              <h4 className={styles.sectionTitle}>Genre</h4>
              <span className={`${styles.chevron} ${isGenreOpen ? styles.chevronOpen : ''}`}>
                ›
              </span>
            </button>
            <ul className={`${styles.linkList} ${styles.genreGrid} ${isGenreOpen ? styles.open : ''}`}>
              {genreLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className={styles.link}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkSection}>
            <button 
              className={styles.sectionHeader}
              onClick={() => setIsBantuanOpen(!isBantuanOpen)}
            >
              <h4 className={styles.sectionTitle}>Bantuan</h4>
              <span className={`${styles.chevron} ${isBantuanOpen ? styles.chevronOpen : ''}`}>
                ›
              </span>
            </button>
            <ul className={`${styles.linkList} ${isBantuanOpen ? styles.open : ''}`}>
              {bantuanLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className={styles.link}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
