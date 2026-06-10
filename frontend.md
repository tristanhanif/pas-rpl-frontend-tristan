# 📘 Dokumentasi Integrasi Frontend - PAS RPL Task Manager

Dokumen ini berisi panduan terpisah untuk proyek **Frontend (FE)** sesuai dengan kriteria penilaian PAS (Penilaian Akhir Semester) Rekayasa Perangkat Lunak. Dokumen ini diletakkan di dalam folder root khusus proyek Frontend agar terpisah dari repositori Backend.

---

## 🎯 Kriteria & Spesifikasi Proyek Frontend

Siswa diwajibkan membangun antarmuka dinamis yang terintegrasi dengan REST API Backend dengan ketentuan sebagai berikut:

1. **Manajemen Session**: Memanfaatkan penyimpanan lokal (`LocalStorage`) untuk menyimpan dan menjaga JWT (JSON Web Token).
2. **Halaman Autentikasi**: Form bersih dan responsif untuk proses **Login** & **Register** ke backend. Jika login sukses, token JWT wajib disimpan ke `LocalStorage`.
3. **Halaman Dashboard (Protected Route)**:

   * **Proteksi Akses**: Jika tidak ada token di `LocalStorage`, sistem otomatis melakukan *redirect* (pengalihan) kembali ke halaman Login.
   * **Informasi Pengguna**: Menampilkan nama user yang sedang aktif login di pojok kanan atas aplikasi.
   * **Interseptor Request**: Setiap kali melakukan request data (`Fetch` / `Axios`) ke backend untuk mengambil tugas, frontend wajib menyisipkan JWT Token pada komponen **Header Authorization** (`Bearer <token>`).

4. **Fitur Logout**: Tombol fungsional untuk menghapus JWT Token dari `LocalStorage` dan mengembalikan user ke halaman Login.

---

## 📂 Struktur Arsitektur Folder Proyek Frontend

Disarankan menggunakan struktur folder modular berikut agar kodingan rapi dan mudah dinilai oleh guru:

```text
PAS_RPL_FRONTEND_TRISTAN/
├── public/
├── src/
│   ├── assets/          # File gambar, logo, atau CSS global
│   ├── components/      # Komponen kecil (Navbar, ProtectedRoute)
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/           # Halaman utama aplikasi
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── services/        # Konfigurasi komunikasi API (Axios/Fetch)
│   │   └── api.js
│   ├── App.jsx          # Root Component & Routing
│   └── main.jsx         # Entry point aplikasi
├── .env                 # Menyimpan URL Backend (http://localhost:3004)
└── package.json
```

---

## 💻 Panduan Implementasi Kode Utama

Berikut adalah cetak biru kode (blueprint) berbasis React / Javascript untuk memenuhi kriteria penilaian gurumu:

### 1. Konfigurasi API & Interseptor Header Token (`src/services/api.js`)

Gunakan konfigurasi ini agar setiap kali Frontend memanggil database backend, token JWT otomatis ikut terkirim di komponen Header.

```javascript
import axios from 'axios';

// Membuat instance axios dengan base URL dari backend kamu
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3004',
});

// Otomatis menyisipkan JWT Token ke Header disetiap Request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
```

### 2. Komponen Proteksi Route (`src/components/ProtectedRoute.jsx`)

Komponen ini bertugas mengadang user nakal yang ingin masuk ke Dashboard tanpa melakukan login terlebih dahulu.

```javascript
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  // Jika token TIDAK ADA di LocalStorage, tendang otomatis ke halaman /login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Jika token ADA, izinkan akses masuk ke halaman tujuan
  return children;
};

export default ProtectedRoute;
```

### 3. Logika Halaman Login & Simpan Session (`src/pages/Login.jsx`)

Fokus pada form bersih dan penyimpanan token saat respon backend berstatus sukses.

```javascript
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/auth/login', { email, password });

      // Kriteria PAS: Simpan JWT Token ke dalam LocalStorage
      localStorage.setItem('token', response.data.access_token);

      // Redirect ke halaman Dashboard setelah sukses
      navigate('/dashboard');
    } catch (error) {
      alert('Login Gagal! Periksa kembali email dan password kamu.');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Form Login PAS</h2>
      <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Sign In</button>
    </form>
  );
};

export default Login;
```

### 4. Fitur Logout & Nama User Aktif di Navbar (`src/components/Navbar.jsx`)

Menampilkan informasi user di pojok kanan atas dan menyediakan tombol hapus session token.

```javascript
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ userName }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Kriteria PAS: Hapus JWT Token dari LocalStorage saat logout
    localStorage.removeItem('token');

    // Kembalikan user ke halaman Login
    navigate('/login');
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px' }}>
      <div className="logo"><h3>Task Manager PAS</h3></div>

      <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {/* Kriteria PAS: Menampilkan nama user aktif di pojok kanan atas */}
        <span className="user-name" style={{ fontWeight: 'bold' }}>👤 {userName || 'User'}</span>

        {/* Kriteria PAS: Tombol Logout */}
        <button onClick={handleLogout} style={{ backgroundColor: 'red', color: 'white' }}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
```

---

## 📝 Catatan Pengujian Integrasi FE-BE

### CORS Error

Pastikan Service Backend kamu (NestJS) sudah mengaktifkan fitur CORS (Cross-Origin Resource Sharing) di file `main.ts` backend (`app.enableCors()`), agar Frontend kamu diizinkan untuk menembak API port 3004.

### Pengecekan Token

Cek tab **Application → Local Storage** di Inspect Element Google Chrome untuk memastikan token benar-benar tersimpan atau terhapus saat tombol dicoba.