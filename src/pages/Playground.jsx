/*
 * 📄 FILE: Playground.jsx (Halaman Test Komponen)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Halaman khusus untuk developer. Digunakan untuk menguji/test
 *    komponen-komponen secara terpisah (seperti Button dan Navbar)
 *    tanpa harus membuka halaman sesungguhnya.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - App.jsx → Me-render halaman ini saat URL-nya "/test".
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - Button → Untuk test tampilan tombol (variant primary & google).
 *    - Navbar → Untuk test tampilan navigasi.
 *
 * 4. Logika Utama:
 *    Render area test dengan border putus-putus → tampilkan komponen
 *    Button dan Navbar di dalam box masing-masing untuk dicek tampilannya.
 */
import Button from "../components/Button/Button"; 
import Navbar from "../components/Navbar/Navbar";

function Playground() {
  return (
    <div style={{ padding: '40px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#181a1c', color: '#fff' }}>
      <h1>🚧 Zona Test Komponen</h1>
      <p>Gunakan halaman ini untuk menguji komponen satu per satu.</p>
      
      <div style={{ marginTop: '40px', padding: '20px', border: '2px dashed #444', borderRadius: '12px' }}>
        
        <h3>1. Test Button</h3>
        <div style={{ width: "300px", margin: "0 auto", padding: "20px", background: "#000" }}>
            <p>Variant: Primary</p>
            <Button label="Masuk Sekarang" variant="primary" />

            <p style={{marginTop: "20px"}}>Variant: Google</p>
            <Button label="Masuk Google" variant="google" />
        </div>

        <h3 style={{marginTop: "50px"}}>2. Test Navbar</h3>
        <div style={{ border: "1px solid gray", position: "relative", height: "100px" }}>
            <Navbar /> 
        </div>

      </div>
    </div>
  );
}

export default Playground;