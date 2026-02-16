/*
 * 📄 FILE: main.jsx
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    File ini adalah "pintu masuk pertama" dari seluruh aplikasi React.
 *    Tugasnya cuma satu: menyalakan mesin React dan menempel komponen <App />
 *    ke elemen <div id="root"> yang ada di index.html.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Dipanggil otomatis oleh index.html lewat tag <script>.
 *    - Ini adalah file PERTAMA yang dijalankan saat web dibuka.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - App.jsx → Komponen utama yang berisi semua halaman & routing.
 *    - index.css → Style global (font, warna dasar, reset CSS).
 *    - react-router-dom (BrowserRouter) → Membungkus App supaya bisa pindah halaman.
 *
 * 4. Logika Utama:
 *    Ambil elemen "root" dari HTML → bungkus App dengan StrictMode (mode aman React)
 *    dan BrowserRouter (supaya routing jalan) → render ke layar.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
