# Build dan deployment Vercel

1. Pasang Node.js dan Emscripten SDK versi stabil. Di Windows PowerShell, install sekali:

   ```powershell
   git clone https://github.com/emscripten-core/emsdk.git
   cd emsdk
   .\emsdk.bat install latest
   .\emsdk.bat activate latest
   ```

   Buka ulang Emscripten Command Prompt/terminal setelah aktivasi, lalu cek `emcc --version`. Ikuti [panduan install resmi Emscripten](https://emscripten.org/docs/getting_started/downloads.html) bila perlu prasyarat platform lain.
2. Jalankan `npm ci`, `npm run build:wasm`, `npm test`, `npm run test:c`, lalu `npm run build`.
3. Commit `public/wasm/transim.js` dan `public/wasm/transim.wasm` yang dihasilkan dari source C terbaru, atau buat pipeline CI yang membangun keduanya memakai Emscripten sebelum Vite.
4. Hubungkan repository GitHub ke Vercel. Build command: `npm run build`; output directory: `dist`.
5. `vercel.json` mengatur fallback React Router dan MIME `application/wasm` untuk `/wasm/*`.
6. Layani production melalui HTTPS agar service worker aktif. Localhost juga mendukung pengembangan service worker.

Build `npm run build:wasm` gagal eksplisit apabila `emcc` tidak ditemukan; ia tidak membuat modul tiruan.
