export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ammarporto.vercel.app";

export const profile = {
  name: "Ammar Luthfi Azzufar",
  fullName: "Muhammad Ammar Luthfi Azzufar",
  role: "Full-Stack Developer",
  location: "Tasikmalaya, Jawa Barat",
  email: "luthfiazzufar2@gmail.com",
  phone: "+62 895-3541-02316",
  whatsapp:
    "https://wa.me/62895354102316?text=" +
    encodeURIComponent("Halo Ammar, saya melihat portofolio kamu dan ingin berdiskusi."),
  summary:
    "Mahasiswa Informatika Universitas Siliwangi (IPK 3,83) yang membangun aplikasi web dan mobile dari antarmuka sampai basis data. Terbiasa dengan Next.js, TypeScript, dan Supabase, dengan pengalaman pada algoritma pencarian rute, machine learning, pengujian terstruktur, dan dokumentasi teknis.",
} as const;

export const socials = [
  {
    label: "LinkedIn",
    handle: "Muhammad Ammar Luthfi Azzufar",
    href: "https://www.linkedin.com/in/muhammad-ammar-luthfi-azzufar-7684a8319",
  },
  { label: "GitHub", handle: "AmmarRuncandel", href: "https://github.com/AmmarRuncandel" },
  { label: "Instagram", handle: "@ammarluthfiii", href: "https://www.instagram.com/ammarluthfiii" },
  { label: "TikTok", handle: "@zlzzzzzzzzzzz", href: "https://www.tiktok.com/@zlzzzzzzzzzzz" },
  {
    label: "YouTube",
    handle: "Muhammad Ammar Luthfi Azzufar",
    href: "https://www.youtube.com/@muhammadammarluthfiazzufar9968",
  },
] as const;

/** Yang dipindai HRD lebih dulu. */
export const facts = [
  { term: "Status", detail: "Terbuka untuk peluang kerja dan kolaborasi" },
  { term: "Pendidikan", detail: "S1 Informatika, Universitas Siliwangi, IPK 3,83 dari 4,00" },
  { term: "Sertifikasi", detail: "MikroTik MTCNA, nilai ujian 92%" },
  { term: "Domisili", detail: "Tasikmalaya, Jawa Barat (WIB)" },
] as const;

export const journey = [
  {
    period: "Feb 2026 – sekarang",
    title: "Lead dan Full-Stack Developer",
    place: "Tim 212",
    detail:
      "Mengoordinasi tim freelance beranggotakan 5 orang yang mengerjakan aplikasi web, aplikasi mobile, dan solusi algoritma, lengkap dengan dokumentasi teknis dan pengujiannya.",
  },
  {
    period: "2026",
    title: "IT Developer",
    place: "Proyek riset PRABU, CV Alphabet Indonesia",
    detail:
      "Membangun platform belajar AR tentang tokoh sejarah Sunda dalam tim yang dipimpin dosen dan didanai Hibah Prototipe BIMA 2026. Ikut menguji langsung bersama siswa SMA di Tasikmalaya.",
  },
  {
    period: "Mei – Okt 2026",
    title: "Ketua LKM",
    place: "Universitas Siliwangi",
    detail: "Memimpin LKM dan menjadi panitia seminar nasional kampus.",
  },
  {
    period: "Nov 2025 – sekarang",
    title: "Anggota Google Developer Group",
    place: "Komunitas GDG",
    detail: "Bergabung setelah mengikuti DevFest Bandung.",
  },
  {
    period: "2024 – 2028",
    title: "S1 Informatika",
    place: "Universitas Siliwangi, Tasikmalaya",
    detail: "Perkiraan lulus 2028. IPK 3,83 dari 4,00; IP semester naik dari 3,65 di semester 1 menjadi 3,92 di semester 5.",
  },
  {
    period: "2018 – 2024",
    title: "SMP dan SMA",
    place: "SMP 2 dan SMA 2",
    detail: "SMP pada 2018 – 2021, dilanjutkan SMA pada 2021 – 2024.",
  },
  {
    period: "2024",
    title: "Asisten Perpustakaan",
    place: "SMPN 1 Tasikmalaya",
    detail: "Menata buku pelajaran yang dikembalikan dan membagikan buku baru dari kementerian.",
  },
] as const;

/** Dari portofolio versi sebelumnya. */
export const services = [
  {
    id: "system",
    title: "Perancangan perangkat lunak",
    detail:
      "Memecah masalah yang rumit menjadi arsitektur sistem yang jelas, dengan logika dan efisiensi sebagai pertimbangan utama.",
  },
  {
    id: "mobile",
    title: "Aplikasi mobile",
    detail: "Membangun aplikasi Android dan iOS dari satu basis kode Flutter, dari rancangan sampai siap dipakai.",
  },
  {
    id: "web",
    title: "Pengembangan web",
    detail: "Membuat situs yang cepat, responsif, dan mudah dipakai dengan React dan Next.js.",
  },
] as const;

export const workstation = {
  name: "Lenovo LOQ 15",
  specs: [
    { term: "Prosesor", detail: "Intel Core i5 seri HX generasi ke-13" },
    { term: "Grafis", detail: "NVIDIA GeForce RTX 3050 Laptop, 6 GB" },
    { term: "Layar", detail: "15,6 inci FHD IPS, 144 Hz, 100% sRGB" },
    { term: "Memori dan penyimpanan", detail: "DDR5 dan SSD NVMe PCIe Gen 4" },
  ],
} as const;

export const languages = ["Indonesia (penutur asli)", "Inggris (membaca dan menulis teknis)"];

export type Certificate = {
  title: string;
  issuer: string;
  year?: string;
  note?: string;
  /** Path gambar di public/, misalnya "/sertifikat/mtcna.webp". Bila diisi, tombol "Lihat sertifikat" muncul. */
  image?: string;
};

export const certificates: Certificate[] = [
  {
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    year: "Mei 2026",
    note: "Nilai ujian 92%",
  },
  {
    title: "Hak cipta program PRABU",
    issuer: "Kementerian Hukum",
    year: "2026",
    note: "Nomor 001478166",
  },
  {
    title: "Penghargaan “Prestasi Terbaik di Perguruan Tinggi”",
    issuer: "Yayasan Primajasa",
    year: "2026",
  },
  {
    title: "Peserta hackathon",
    issuer: "Kategori Data Mining dan Blockchain",
    year: "Agustus 2026",
  },
  { title: "Beasiswa Pijak AI x IBM SkillsBuild", issuer: "Pijak dan IBM SkillsBuild" },
  { title: "Peserta DevFest Bandung", issuer: "Google Developer Group", year: "2025" },
];
