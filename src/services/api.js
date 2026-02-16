/*
 * 📄 FILE: api.js (Services Layer)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    File ini adalah "kurir data" atau "pabrik pengambil data" dari server.
 *    Semua komunikasi antara aplikasi dan server backend (API) dilakukan di sini.
 *    Bayangkan seperti pelayan restoran yang mengambil pesanan dari dapur (server).
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - Home.jsx → Memanggil getMovies() untuk mengambil daftar film dari server.
 *    - (Bisa dipanggil file lain di masa depan untuk create/update/delete film).
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - axios → Library untuk mengirim request HTTP ke server (GET, POST, PUT, DELETE).
 *    - .env (VITE_API_BASE_URL) → Alamat server diambil dari file environment.
 *
 * 4. Logika Utama:
 *    Buat instance axios dengan baseURL dari .env → sediakan 4 fungsi CRUD:
 *    getMovies (ambil semua film), createMovie (tambah film baru),
 *    updateMovie (edit film), deleteMovie (hapus film) →
 *    setiap fungsi mengirim request ke server dan mengembalikan hasilnya.
 */
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getMovies = async () => {
  try {
    const response = await api.get('/movies');
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};

export const createMovie = async (movieData) => {
  try {
    const response = await api.post('/movies', movieData);
    return response.data;
  } catch (error) {
    console.error("Error creating movie:", error);
    throw error;
  }
};

export const updateMovie = async (id, movieData) => {
  try {
    const response = await api.put(`/movies/${id}`, movieData);
    return response.data;
  } catch (error) {
    console.error("Error updating movie:", error);
    throw error;
  }
};

export const deleteMovie = async (id) => {
  try {
    const response = await api.delete(`/movies/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting movie:", error);
    throw error;
  }
};

export default api;
