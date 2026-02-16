/*
 * 📄 FILE: ChillLogo.jsx (Komponen Logo Chill)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan logo "CHILL" (ikon + teks) yang dipakai di banyak tempat.
 *    Mendukung ukuran berbeda (small, medium) lewat props "size".
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Navbar → Logo kecil di navbar atas.
 *    - Footer → Logo kecil di bagian bawah halaman.
 *    - AuthLayout → Logo medium di halaman Login/Register.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - ChillLogo.css → Styling logo (ukuran ikon dan teks per size).
 *    - /chill.svg → File gambar ikon Chill dari folder public.
 *
 * 4. Logika Utama:
 *    Terima props "size" → render div dengan class yang sesuai size →
 *    di dalamnya ada gambar ikon chill.svg dan teks "CHILL".
 */
import './ChillLogo.css';

const ChillLogo = ({ size = 'medium' }) => {
  return (
    <div className={`chill-logo chill-logo--${size}`}>
      <img src="/chill.svg" alt="Chill Icon" className="chill-logo__icon" />
      <span className="chill-logo__text">CHILL</span>
    </div>
  );
};

export default ChillLogo;
