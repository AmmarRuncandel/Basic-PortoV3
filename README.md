# Portofolio Ammar Luthfi Azzufar

Situs portofolio statis dengan Next.js, TypeScript, Tailwind CSS, Three.js, Framer Motion, dan Lucide. Tidak memakai basis data.

Hero-nya adalah pulau 3D berbentuk huruf A. Algoritma A* benar-benar berjalan di atasnya untuk mencari rute ke titik yang diklik pengunjung.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Mengubah isi

| Yang diubah | Berkas |
| --- | --- |
| Profil, kontak, perjalanan, sertifikat | `data/profile.ts` |
| Proyek dan daftar keahlian | `data/projects.ts` |
| Gambar proyek | `public/proyek/` |
| Gambar sertifikat | `public/sertifikat/` |
| Bentuk pulau dan logika A* | `lib/island.ts` |

Untuk menampilkan berkas sertifikat, taruh gambarnya di `public/sertifikat/` lalu isi `image` di `data/profile.ts`. Tombol “Lihat sertifikat” muncul otomatis.

Alamat situs untuk SEO diatur lewat `NEXT_PUBLIC_SITE_URL` (bawaan: `https://ammarporto.vercel.app`).
