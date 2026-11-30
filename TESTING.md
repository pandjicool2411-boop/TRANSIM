# Testing

## Skenario yang disediakan

- `engine/tests/test_list.c`: list kosong, init, insert tail, traversal, bounds, delete head/middle, pointer validation, circular lap, cleanup.
- `src/lib/storage.test.js`: schema/import validation.
- `src/lib/quiz.test.js`: 10 soal, pengacakan, bank soal lintas materi.
- `src/App.test.jsx`: navigasi, pembuatan rute, dan validasi minimal halte.
- `tests/e2e/transim.spec.js`: alur halaman, setup koridor, pembelajaran, dan backup UI.

## Perintah

`npm run test:c`, `npm test`, dan `npm run test:e2e`.

## Hasil aktual di checkout ini

- `npm test`: 7 unit/frontend tests passed.
- `npm run test:c`: C core dan facade API passed dengan GCC strict warnings. ASan/UBSan tidak tersedia di GCC Windows checkout ini.
- `npm run build`: production Vite build passed.
- `npm run test:e2e`: 4 skenario passed (navigasi, pembuatan rute, kuis, dan simulasi terkunci tanpa WASM); command keluar dengan status 0.
- `npm run build:wasm`: tidak berjalan karena `emcc` belum terpasang. Output gagal secara eksplisit; tidak ada artefak WASM palsu.

Tes integrasi browser dengan modul WASM yang sudah dikompilasi masih perlu dijalankan setelah Emscripten tersedia.
