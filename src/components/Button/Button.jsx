/*
 * 📄 FILE: Button.jsx (Komponen Tombol Reusable)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Komponen tombol yang bisa dipakai berulang di seluruh aplikasi.
 *    Mendukung beberapa tampilan (variant): "primary" (biru) dan "google"
 *    (dengan ikon Google). Seperti cetakan kue yang hasilnya bisa beda
 *    tergantung adonan (props) yang dikirim.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Login.jsx → Tombol "Masuk" dan "Masuk dengan Google".
 *    - Register.jsx → Tombol "Daftar" dan "Daftar dengan Google".
 *    - Playground.jsx → Test tampilan tombol.
 *    - Menerima props: label, variant, icon, onClick, type.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - Button.module.css → Styling tombol (warna, ukuran, hover effect).
 *
 * 4. Logika Utama:
 *    Terima props → gabungkan CSS class berdasarkan variant →
 *    render tombol dengan ikon (jika ada) dan label teks.
 */
import styles from './Button.module.css';

const Button = ({ 
  label, 
  variant = "primary", 
  icon, 
  onClick, 
  type = "button" 
}) => {
  const buttonClass = `${styles.btn} ${styles[variant]}`;

  return (
    <button type={type} className={buttonClass} onClick={onClick}>
      {icon && <span className={styles.icon}>{icon}</span>}
      {label}
    </button>
  );
};

export default Button;
