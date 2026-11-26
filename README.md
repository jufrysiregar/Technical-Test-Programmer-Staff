# Technical Test - Programmer Staff

Repositori ini berisi hasil pengerjaan dua tugas pemrograman: **FizzBuzz** dan **Aplikasi Todo List (CRUD)**.

## Struktur Folder
- `FizzBuzz/` — Implementasi program FizzBuzz (angka 1–100) menggunakan Java (`FizzBuzz.java`).
- `todolist/` — Aplikasi web Todo List berbasis HTML, CSS, dan JavaScript (`index.html`, `style.css`, `script.js`).
- `README.md` — Dokumentasi dan panduan menjalankan program.

---

## Cara Menjalankan Program

### 1. FizzBuzz (Java)
**Prasyarat:** Java Development Kit (JDK) terinstal.

1. Buka terminal dan masuk ke folder `FizzBuzz`:
   `cd FizzBuzz`
2. Kompilasi kode sumber:
   `javac FizzBuzz.java`
3. Jalankan program:
   `java FizzBuzz`

---

### 2. Todo List Web App (HTML, CSS, JavaScript)
1. Buka terminal dan masuk ke folder `todolist`:
   `cd todolist`
2. Jalankan server lokal (menggunakan Python):
   `python -m http.server 5500`
3. Buka browser dan akses `http://localhost:5500` (atau buka langsung `index.html` di browser).

**Fitur yang tersedia:**
- Menambah tugas baru (`Create`)
- Menampilkan dan memfilter tugas: Semua, Aktif, Selesai (`Read`)
- Mengedit teks tugas dan menandai tugas sebagai selesai (`Update`)
- Menghapus tugas satuan maupun seluruh tugas yang sudah selesai (`Delete`)
- Penyimpanan otomatis menggunakan `localStorage` browser