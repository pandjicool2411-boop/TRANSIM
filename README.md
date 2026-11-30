# TRANSIM

TRANSIM (Transportation Route Simulator) menghubungkan pengelolaan koridor transportasi dengan pembelajaran struktur Single, Double, dan Circular Linked List. Antarmuka berbahasa Indonesia; seluruh data disimpan lokal di browser.

## Fitur yang tersedia

- CRUD koridor dan halte dengan shared stop, kode otomatis, pengurutan, arsip, dan pemulihan.
- Materi pengantar dan tiga tipe linked list, diagram pointer, serta kuis acak 10 soal dengan nilai terbaik/terakhir.
- Riwayat simulasi, penyaringan, pengurutan, dan penghapusan.
- Ekspor/impor JSON (replace) dengan validasi sebelum perubahan.
- Core struktur C, facade Emscripten/WASM, validasi/snapshot pointer, source C yang dapat dilihat.
- Tema terang/gelap, layout responsif, indikator offline, serta service worker.

## Prasyarat

- Node.js 20.19+ atau 22.12+ dan npm.
- GCC/Clang untuk tes native C.
- Emscripten SDK aktif (`emcc`) untuk membangun simulator WebAssembly.

## Menjalankan

```sh
npm install
npm run dev
```

Untuk mengaktifkan halaman simulasi, aktifkan Emscripten SDK lalu jalankan `npm run build:wasm`, kemudian jalankan dev server atau production build. Tanpa artefak WASM, aplikasi sengaja menonaktifkan tombol Mulai Simulasi.

## Verifikasi

```sh
npm run test:c
npm test
npm run test:e2e
npm run build
```

Lihat [TESTING.md](TESTING.md), [ARCHITECTURE.md](ARCHITECTURE.md), [DATA_STRUCTURE.md](DATA_STRUCTURE.md), [DEPLOYMENT.md](DEPLOYMENT.md), dan [USER_GUIDE.md](USER_GUIDE.md).
