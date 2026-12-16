# Project Rules & Context — myporto-new

## Project Structure
- Root folder: `myporto-new`
- Framework: Next.js (App Router) dengan TypeScript (`tsconfig.json`, `next.config.ts`)
- Styling: Tailwind CSS (`postcss.config.mjs`)
- Linter: ESLint (`eslint.config.mjs`)
- Source code utama berada di dalam folder `src/`:
  - `src/app/` — Halaman dan route handler Next.js
  - `src/components/` — Komponen UI yang sudah ada
  - `public/` — Aset statis

## Strict Additive-Only Constraint (WAJIB DIPATUHI)
- MODE ADDITIVE-ONLY: Tugas utama agen adalah MENAMBAHKAN file baru, komponen baru, atau script baru.
- DILARANG mengedit, menghapus, memindahkan, atau merombak struktur file dan folder yang sudah ada di `src/app/`, `src/components/`, `public/`, maupun file konfigurasi root (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.env.local`) kecuali diminta secara eksplisit oleh user pada prompt saat ini.

## Lokasi Penempatan File & Script Baru
- Komponen UI tambahan: simpan di folder terpisah `src/components/addons/`
- Helper / logic tambahan: simpan di `src/lib/addons/`
- API Route baru (jika diminta): simpan di sub-route baru di dalam `src/app/api/` tanpa menyentuh route yang sudah ada
- Script utilitas / automasi: simpan di folder `scripts/` pada root proyek

## Verification & Reporting
- Setelah membuat file atau script baru, jalankan `npx tsc --noEmit` untuk memastikan tidak ada error TypeScript.
- Laporkan daftar path file baru yang dibuat dan konfirmasi bahwa file lama tidak diubah.

## Git & Push Rules (Additive-Only Safe)
- Patuhi mode additive-only: jangan mengedit atau menghapus file/folder yang sudah ada kecuali diminta eksplisit pada prompt saat ini.
- Sebelum `git push`, cek `git status` dan pastikan tidak ada perubahan tak terduga pada file lama atau file konfigurasi root (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.env.local`).
- Jalankan `npx tsc --noEmit` dan `npm run lint` sebelum `git push`.
- Gunakan pesan commit yang jelas dan ringkas (misalnya `feat: ...`, `chore: ...`, `docs: ...`).
- Hindari `git push --force` dan jangan push langsung ke `main`/`master` tanpa konfirmasi eksplisit.