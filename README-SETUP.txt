LOVE × AiKo — Gemini Secure Edition

1. API key yang pernah ada di index.html sudah terekspos. Cabut/rotasi key lama di Google AI Studio / Google Cloud Console.
2. Buat Cloudflare Worker baru dan tempel isi worker/index.js, lalu Deploy.
3. Di Worker > Settings > Variables and Secrets, buat Secret bernama GEMINI_API_KEY dengan API key Gemini BARU.
4. Opsional: buat variable GEMINI_MODEL = gemini-2.5-flash.
5. Salin URL Worker. Di index.html ganti https://YOUR-WORKER.workers.dev/api/chat dengan URL Worker kamu + /api/chat.
6. Upload index.html, style.css, script.js ke repository GitHub Pages.

API key tidak boleh dimasukkan ke HTML atau JavaScript frontend. Riwayat chat maksimal 20 pesan dan tersimpan di memori tab; refresh menghapus sesi. Lampiran di versi sumber masih placeholder.
