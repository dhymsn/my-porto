#!/usr/bin/env bash
set -euo pipefail

COMMIT_MSG="${1:-}"
BRANCH="${2:-$(git rev-parse --abbrev-ref HEAD)}"

if [ "$BRANCH" = "main" ] || [ "$BRANCH" = "master" ]; then
  echo "Peringatan: Anda berada di branch '$BRANCH'."
fi

echo "[1/4] Memeriksa status Git..."
git status -s

echo "[2/4] Menjalankan validasi TypeScript & Lint..."
npx tsc --noEmit
npm run lint

if [ -n "$COMMIT_MSG" ]; then
  echo "[3/4] Stage dan commit perubahan..."
  git add .
  git commit -m "$COMMIT_MSG"
else
  echo "[3/4] Melewati commit otomatis (pesan commit kosong)."
fi

if command -v claude >/dev/null 2>&1 && [ -f "CLAUDE.md" ]; then
  echo "[4/4] Memeriksa perubahan terhadap CLAUDE.md..."
  DIFF_INFO=$(git diff HEAD~1 --name-status 2>/dev/null || git status -s)
  claude -p "Baca CLAUDE.md dan periksa daftar perubahan file berikut. Pastikan aturan additive-only dan lokasi file add-on terpenuhi, lalu beri ringkasan singkat:
$DIFF_INFO" || true
fi

echo "Melakukan git push ke origin/$BRANCH..."
git push origin "$BRANCH"