/*
 * 📄 FILE: AuthLayout.jsx (Template Halaman Login/Register)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Komponen "bungkus" atau template untuk halaman-halaman auth
 *    (Login dan Register). Menyediakan background gambar, card transparan,
 *    logo Chill, judul, dan subtitle — tinggal isi form-nya saja di dalamnya.
 *    Bayangkan seperti "bingkai foto" yang sama, tapi isi fotonya beda.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Login.jsx → Membungkus form login di dalamnya.
 *    - Register.jsx → Membungkus form registrasi di dalamnya.
 *    - Menerima props: children (isi form), title, subtitle, backgroundImage.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - ChillLogo → Logo "CHILL" di atas card.
 *    - AuthLayout.css → Styling layout auth (background, card transparan).
 *
 * 4. Logika Utama:
 *    Render container fullscreen dengan background gambar → di atasnya
 *    tampilkan card semi-transparan berisi logo + judul + subtitle +
 *    children (form yang dikirim dari Login/Register).
 */
import './AuthLayout.css';
import ChillLogo from '../ChillLogo/ChillLogo';

const AuthLayout = ({ children, title, subtitle, backgroundImage }) => {
  return (
    <div className="auth-container">
      <div 
        className="auth-background" 
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      
      <div className="auth-card">
        <div className="auth-header">
          <ChillLogo size="medium" />
          <h2 className="auth-title">{title}</h2>
          <p className="auth-subtitle">{subtitle}</p>
        </div>
        
        <div className="auth-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
