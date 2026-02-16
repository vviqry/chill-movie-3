/*
 * 📄 FILE: Register.jsx (Halaman Daftar Akun)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan halaman pendaftaran akun baru. Mirip halaman Login,
 *    tapi ada tambahan field "Konfirmasi Kata Sandi" dan tombolnya "Daftar".
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - App.jsx → Me-render halaman ini saat URL-nya "/register".
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - AuthLayout → Template bungkus tampilan auth (sama seperti Login).
 *    - Button → Komponen tombol reusable.
 *    - Login.css → Menggunakan CSS yang sama dengan halaman Login (supaya konsisten).
 *
 * 4. Logika Utama:
 *    Render AuthLayout → tampilkan form daftar (username, password,
 *    konfirmasi password, masing-masing punya toggle show/hide) →
 *    tombol "Daftar" dan "Daftar dengan Google".
 */
import { useState } from "react";
import AuthLayout from "../../components/Layout/AuthLayout.jsx";
import Button from "../../components/Button/Button.jsx";
import "../Login/Login.css";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <AuthLayout
      title="Daftar"
      subtitle="Selamat datang!"
      backgroundImage="/layout_register.jpg"
    >
      <form className="auth-form">
        <div className="form-group">
          <label>Username</label>
          <input type="text" placeholder="Masukkan username" />
        </div>

        <div className="form-group">
          <label>Kata Sandi</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              <img src="/mata.png" alt="Toggle password" />
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>Konfirmasi Kata Sandi</label>
          <div className="password-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <img src="/mata.png" alt="Toggle password" />
            </button>
          </div>
          <p>
            Sudah punya akun? <b>Masuk</b>
          </p>
        </div>

        <div className="button-group">
          <Button label="Daftar" variant="primary" type="submit" />
          <p className="atau-text">Atau</p>
          <Button
            label="Daftar dengan Google"
            variant="google"
            icon={
              <img src="/google.png" alt="Google" style={{ width: "20px" }} />
            }
          />
        </div>
      </form>
    </AuthLayout>
  );
};

export default Register;
