# Arsitektur TRANSIM

## Lapisan

- **React + Vite** menangani navigasi, halaman, input, tema, dan visualisasi SVG/diagram.
- **C (`engine/`)** memiliki kepemilikan node, pointer, traversal, insert/delete, validasi, dan pembuatan snapshot.
- **Emscripten/WebAssembly** membangun `engine/src/list.c` bersama `wasm_api.c` menjadi `public/wasm/transim.js` dan `.wasm`.
- **JavaScript bridge** memanggil API C, menyusun metadata UI, dan mengatur timer. JavaScript tidak membuat linked list simulasi.
- **LocalStorage** menyimpan metadata aplikasi dengan versi schema 1; JSON export/import menjadi backup replace.
- **Service worker** menyimpan app shell dan resource same-origin yang diminta untuk kunjungan offline selanjutnya.

## Batas tanggung jawab

Urutan halte pada rute merupakan data bisnis/presentasi. Saat memulai simulasi, bridge mengirim ID halte satu per satu ke alokasi node C. Snapshot JSON C menjadi sumber node ID, relasi NEXT/PREV, status, HEAD, TAIL, NULL, posisi, dan putaran untuk diagram.

## Storage

Satu dokumen `transim:data:v1` mengelompokkan `routes`, `stops`, kode yang pernah digunakan, `history`, `quizzes`, `learning`, dan `theme`. Relasi many-to-many disimpan sebagai urutan `stopIds` pada rute. ID internal adalah UUID; kode TR/ST yang telah digunakan disimpan agar tidak dialokasikan ulang.

## Batas implementasi saat ini

Toolchain Emscripten tidak tersedia di checkout ketika pengerjaan dilakukan. Source C, build script, dan facade telah disiapkan, tetapi artefak WASM belum dihasilkan dan browser belum dapat menjalankan simulasi. Jangan menyebut simulasi/browser integration telah lulus sampai artefak dibuat dan tes integrasinya dijalankan.
