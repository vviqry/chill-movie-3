/*
 * 📄 FILE: Navbar.jsx (Komponen Navigasi Atas)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan bar navigasi di bagian atas halaman. Berisi logo Chill,
 *    menu (Series, Film, Daftar Saya), dan avatar user dengan dropdown
 *    (Profil Saya, Ubah Premium, Keluar).
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Home.jsx, DaftarSaya.jsx, Playground.jsx → Dipakai di atas setiap halaman utama.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - ChillLogo → Menampilkan logo "CHILL" di kiri navbar.
 *    - react-router-dom (Link) → Untuk navigasi tanpa reload halaman.
 *    - Navbar.module.css → Styling khusus navbar.
 *
 * 4. Logika Utama:
 *    Render navbar dengan 2 bagian: kiri (logo + menu link) dan kanan
 *    (avatar user) → klik avatar membuka/tutup dropdown menu →
 *    dropdown berisi link ke Profil, Premium, dan Keluar (ke /login).
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';
import ChillLogo from '../ChillLogo/ChillLogo';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <div className={styles.leftSection}>
          <Link to="/">
            <ChillLogo size="small" />
          </Link>
          
          <ul className={styles.menu}>
            <li><a href="#" className={styles.menuLink}>Series</a></li>
            <li><a href="#" className={styles.menuLink}>Film</a></li>
            <li><Link to="/daftar-saya" className={styles.menuLink}>Daftar Saya</Link></li>
          </ul>
        </div>

        <div className={styles.rightSection}>
          <div 
            className={styles.avatarContainer}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <img src="/avatar.png" alt="Profile" className={styles.avatar} />
            <span className={styles.dropdownArrow}>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
          </div>

          {isDropdownOpen && (
            <div className={styles.dropdown}>
              <a href="#" className={styles.dropdownItem}>
                <img src="/akun.png" alt="Profil" className={styles.dropdownIcon} />
                Profil Saya
              </a>
              <a href="#" className={styles.dropdownItem}>
                <img src="/star.png" alt="Premium" className={styles.dropdownIcon} />
                Ubah Premium
              </a>
              <Link to="/login" className={styles.dropdownItem}>
                <img src="/keluar.png" alt="Keluar" className={styles.dropdownIcon} />
                Keluar
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

