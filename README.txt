BUGENVIL 25 - CLOUDFLARE WORKERS STATIC ASSETS

Struktur:
- public/index.html : halaman website
- src/index.js      : Worker yang meneruskan permintaan ke Static Assets
- wrangler.jsonc    : konfigurasi deployment

Catatan:
1. Link Papa saat ini masih mengarah ke root domain Worker yang sama.
2. Link Mama (href="url") dan Kategori (href="url3") masih placeholder.
   Ganti dengan URL halaman tujuan saat halaman tersebut sudah tersedia.
3. HTML dibersihkan dari teks duplikat/karakter sisa yang ikut tertempel di akhir pesan.

Untuk deployment melalui Wrangler:
  npx wrangler deploy

Jangan mengganti konfigurasi Production sebelum memastikan metode deployment
yang sedang digunakan dan menyimpan salinan konfigurasi/kode lama.
