export type Project = {
  slug: string;
  name: string;
  year: number;
  kind: "Web" | "Mobile" | "AI dan algoritma" | "Grafika 3D" | "IoT";
  summary: string;
  stack: string[];
  repo?: string;
  demo?: string;
  image?: string;
  /** Tampil besar di beranda. */
  featured?: boolean;
  role?: string;
  /** Punya `points` berarti punya halaman detail di /proyek/[slug]. */
  points?: string[];
};

const gh = (name: string) => `https://github.com/AmmarRuncandel/${name}`;

/** Hanya demo yang masih aktif yang ditautkan (dicek 25 Desember 2026). */
export const projects: Project[] = [
  {
    slug: "desa-nanggewer",
    name: "Situs Desa Nanggewer",
    year: 2026,
    kind: "Web",
    summary:
      "Situs resmi pemerintah desa di Kecamatan Pagerageung, Tasikmalaya. Warga bisa melihat profil desa, anggaran, berita, UMKM, dan mengurus layanan surat.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Framer Motion"],
    repo: gh("Nanggewer"),
    demo: "https://nanggewer-tasikmalaya.vercel.app",
    image: "/proyek/nanggewer.webp",
    featured: true,
    points: [
      "Halaman publik untuk data penduduk, APBDes, produk hukum, wisata, UMKM, dan berita desa.",
      "Panel admin agar petugas desa bisa memperbarui isi situs sendiri, termasuk unggah foto dan status layanan.",
      "Hak akses diatur di tingkat basis data Supabase, dan pendaftaran akun umum dimatikan.",
      "Tanpa koneksi basis data pun situs tetap tampil dengan data bawaan dari dokumen desa.",
    ],
  },
  {
    slug: "iconfest",
    name: "ICONFEST 2026",
    year: 2026,
    kind: "Web",
    summary:
      "Situs dan sistem pendaftaran kompetisi IT nasional untuk mahasiswa, dengan lomba Software Development dan Data Mining.",
    stack: ["Next.js", "TypeScript", "Supabase", "Three.js", "Framer Motion"],
    repo: gh("Iconfest"),
    demo: "https://iconfest.vercel.app",
    image: "/proyek/iconfest.webp",
    featured: true,
    points: [
      "Alur lengkap untuk peserta: buat akun, daftarkan tim, unggah bukti pembayaran, lalu pantau status verifikasi.",
      "Halaman panitia untuk memeriksa tim, berkas, dan pengguna.",
      "Berkas peserta dibuka lewat signed URL, sehingga tidak bisa diakses publik.",
      "Formulir dilindungi Cloudflare Turnstile, dan reset kata sandi dikirim lewat email.",
    ],
  },
  {
    slug: "smartbus",
    name: "SmartBus Analytics",
    year: 2026,
    kind: "AI dan algoritma",
    summary:
      "Simulasi yang membandingkan A* dan Uniform Cost Search saat mencari rute bus antarkota di Jawa Barat dan Jakarta.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    repo: gh("SmartBus"),
    demo: "https://smartbus-one.vercel.app",
    image: "/proyek/smartbus.webp",
    featured: true,
    points: [
      "Graf delapan terminal nyata, dengan jarak jalan dari OSRM dan heuristik jarak garis lurus.",
      "Untuk Tasikmalaya ke Kampung Rambutan, kedua algoritma menemukan rute 273 km yang sama, tetapi A* memeriksa lebih sedikit simpul.",
      "Mode hybrid menggabungkan keduanya dengan bobot heuristik adaptif.",
      "Benchmark berulang menampilkan median, rata-rata, dan simpangan baku waktu eksekusi.",
    ],
  },
  {
    slug: "bisindo-vision",
    name: "BISINDO Vision",
    year: 2026,
    kind: "AI dan algoritma",
    summary:
      "Prototipe penerjemah Bahasa Isyarat Indonesia yang membaca gerakan tangan langsung dari kamera browser.",
    stack: ["Next.js", "TypeScript", "MediaPipe", "Tailwind CSS"],
    repo: gh("PKM-Pemweb"),
    demo: "https://bisindo-vision.vercel.app",
    image: "/proyek/bisindo.webp",
    featured: true,
    points: [
      "MediaPipe Hands mendeteksi posisi jari, lalu pengklasifikasi berbasis aturan mengubahnya menjadi kata.",
      "Mode dua arah menaruh sisi kamera dan sisi ucapan ke teks dalam satu layar.",
      "Kamus dengan pencarian dan filter kategori, ditambah modul belajar bertingkat.",
      "Tahapnya masih prototipe: riwayat sesi memakai data contoh.",
    ],
  },
  {
    slug: "fotoblur",
    name: "Fotoblur",
    year: 2026,
    kind: "AI dan algoritma",
    summary:
      "Kamera web yang efek blurnya dikendalikan dengan membuka jari tangan, diproses langsung di browser.",
    stack: ["Next.js", "TypeScript", "TensorFlow.js", "Framer Motion"],
    repo: gh("Fotoblur"),
    demo: "https://ammayfoto.vercel.app",
    image: "/proyek/fotoblur.webp",
    featured: true,
    points: [
      "Model hand pose dari TensorFlow.js berjalan di perangkat pengguna dengan akselerasi WebGL.",
      "Lima jari terbuka mengaktifkan blur pada tampilan kamera seketika.",
      "Antarmuka bergaya neubrutalism dengan kartu yang bisa diseret dan pemutar musik.",
    ],
  },
  {
    slug: "caffe-pos",
    name: "Caffe POS",
    year: 2026,
    kind: "Web",
    summary: "Sistem kasir untuk kafe: transaksi, pembayaran, dan rekap penjualan yang bisa diekspor.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    repo: gh("Caffe"),
    demo: "https://caffe-engginer.vercel.app",
    image: "/proyek/caffe.webp",
    featured: true,
    points: [
      "Tampilan kasir dengan pilihan menu, keranjang, dan jendela pembayaran.",
      "Dasbor serta rekap penjualan yang bisa diekspor ke Excel.",
      "Rancangan skema SQL untuk pengguna, menu, pesanan, dan rincian pesanan.",
    ],
  },
  {
    slug: "pcexpert",
    name: "PCExpert AI",
    year: 2026,
    kind: "AI dan algoritma",
    summary:
      "Sistem pakar yang membantu merakit PC dan memeriksa kecocokan komponennya, dengan mesin penalaran Prolog.",
    stack: ["Next.js", "TypeScript", "Prolog", "Gemini API", "Tailwind CSS"],
    repo: gh("tugasAI"),
    role: "Basis pengetahuan, perancangan aturan, dan integrasi full-stack (tim 3 orang)",
    points: [
      "Aturan Prolog memeriksa soket prosesor, generasi RAM, kebutuhan daya, dan ukuran casing.",
      "Basis data komponen diolah dari 12.797 baris dataset Kaggle.",
      "Chatbot untuk konsultasi, dan halaman untuk menjalankan kueri aturan secara langsung.",
    ],
  },
  {
    slug: "kompresi-terdistribusi",
    name: "Kompresi Data Terdistribusi",
    year: 2026,
    kind: "AI dan algoritma",
    summary:
      "Sistem master–worker yang membagi kompresi file ke banyak komputer dalam satu jaringan lokal.",
    stack: ["Python"],
    repo: gh("kptUAS"),
    points: [
      "File besar dipecah menjadi beberapa bagian, lalu dikompresi paralel di semua inti prosesor tiap worker.",
      "Worker menemukan master sendiri lewat siaran UDP, tanpa perlu mengetik alamat IP.",
      "Jika satu worker mati, heartbeat mendeteksinya dan tugasnya dikirim ulang ke worker lain.",
      "Dilengkapi benchmark untuk membandingkan mode sekuensial, paralel lokal, dan terdistribusi.",
    ],
  },
  {
    slug: "vitas",
    name: "Vitas",
    year: 2026,
    kind: "AI dan algoritma",
    summary:
      "Proyek hackathon: triase dan antrean pasien rumah sakit, dengan prediksi prioritas oleh model AI.",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "XGBoost", "Solidity", "Supabase"],
    repo: gh("hackatontesting"),
    points: [
      "Model XGBoost dengan 61 fitur memprediksi tingkat kegawatan dari tanda vital pasien.",
      "Keluhan yang ditulis bebas dalam Bahasa Indonesia diurai menjadi data terstruktur.",
      "Keputusan triase dicatat ke smart contract yang hanya bisa ditambah, sebagai jejak audit.",
      "Tampilan terpisah untuk pasien, admin, dan dokter.",
    ],
  },
  {
    slug: "hastakarya",
    name: "HastaKarya",
    year: 2026,
    kind: "Web",
    summary:
      "E-commerce kerajinan tangan Indonesia dengan dasbor untuk pembeli, penjual, kurir, dan admin.",
    stack: ["Next.js", "TypeScript", "MySQL", "Recharts", "Framer Motion"],
    repo: gh("Uas-SisFor"),
    points: [
      "Pembeli punya checkout, dompet, ulasan, dan obrolan langsung dengan penjual.",
      "Penjual melihat analitik penjualan dengan filter tanggal dan bisa mengunduh laporan PDF.",
      "Halaman “Untuk Anda” membantu pembeli menemukan produk baru.",
      "Admin mengelola pengguna, penjual, kurir, kupon, dan laporan.",
    ],
  },
  {
    slug: "zmayy",
    name: "Zmayy",
    year: 2026,
    kind: "Mobile",
    summary:
      "Jejaring sosial berbasis lokasi: lihat teman terdekat di peta, mengobrol, dan sembunyikan posisi kapan saja.",
    stack: ["Flutter", "Dart", "Next.js", "TypeScript", "Supabase"],
    repo: gh("Zmayy_Mobile"),
    points: [
      "Aplikasi Flutter terhubung ke REST API Next.js, dengan data di Supabase PostgreSQL.",
      "Ghost mode memberi pengguna kendali atas siapa yang bisa melihat lokasinya.",
      "Login biometrik dan penyimpanan token yang aman di perangkat.",
      "Backend dan versi webnya ada di repositori UASPabp.",
    ],
  },
  {
    slug: "orbital-hidrogen",
    name: "Visualisasi Orbital Hidrogen",
    year: 2026,
    kind: "Grafika 3D",
    summary:
      "Visualisasi orbital atom hidrogen secara realtime dengan C++ dan OpenGL, termasuk mode raytracing di shader.",
    stack: ["C++", "OpenGL", "GLSL", "Python"],
    repo: gh("Uasgrafkom"),
    points: [
      "Empat mode: atom 2D, gelombang 2D, orbital 3D dengan partikel, dan orbital 3D dengan raytracing.",
      "Bilangan kuantum n, l, dan m bisa diubah langsung dari keyboard.",
      "Dikembangkan dari proyek visualisasi atom open source sebagai tugas grafika komputer.",
    ],
  },
  {
    slug: "prabu",
    name: "PRABU",
    year: 2026,
    kind: "Web",
    summary:
      "Platform Bahan Ajar Pahlawan Sunda: media belajar tokoh sejarah Sunda dengan augmented reality, hasil riset bersama CV Alphabet Indonesia.",
    stack: ["Augmented reality"],
    role: "IT Developer dalam tim riset yang dipimpin dosen",
    points: [
      "Didanai Hibah Penelitian Prototipe BIMA 2026.",
      "Diuji di lapangan dan dievaluasi secara terstruktur bersama siswa SMA di Tasikmalaya.",
      "Programnya tercatat sebagai hak cipta di Kementerian Hukum, nomor 001478166.",
    ],
  },
  {
    slug: "tangki-air-iot",
    name: "Tangki Air dan Lampu Otomatis",
    year: 2026,
    kind: "IoT",
    summary: "Pengisian tangki air otomatis dan lampu jarak jauh dengan ESP32, enam jenis sensor, dan layar OLED.",
    stack: ["ESP32"],
  },
  {
    slug: "ecoscan",
    name: "Eco-Scan",
    year: 2026,
    kind: "Mobile",
    summary:
      "Rancangan awal bank sampah digital: AI membantu memilah sampah, imbalannya dicatat di blockchain.",
    stack: ["React Native", "Expo", "TypeScript"],
    repo: gh("ecoscan"),
  },
  {
    slug: "cakrawala",
    name: "Cakrawala",
    year: 2026,
    kind: "Web",
    summary:
      "Sistem informasi perpustakaan dengan trigger MySQL untuk stok dan denda, disusun mengikuti spesifikasi uji BNSP Junior Programmer.",
    stack: ["React", "TypeScript", "Express", "MySQL"],
    repo: gh("CakrawalaBnsp"),
  },
  {
    slug: "penilaian-lkm",
    name: "Penilaian LKM Informatika",
    year: 2026,
    kind: "Web",
    summary: "Platform bagi mentor untuk menilai peserta LKM Informatika 2026 dan mencetak laporannya ke PDF.",
    stack: ["Next.js", "TypeScript", "Supabase", "Framer Motion"],
    repo: gh("webPenilaian"),
    demo: "https://lkm-two.vercel.app",
  },
  {
    slug: "ammarbook",
    name: "AmmarBook",
    year: 2026,
    kind: "Web",
    summary: "Aplikasi manajemen buku dengan CRUD, autentikasi, dan basis data Supabase.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repo: gh("AmmarBook"),
  },
  {
    slug: "ammarbook-mobile",
    name: "AmmarBook Mobile",
    year: 2026,
    kind: "Mobile",
    summary: "Versi Flutter dari AmmarBook, dengan login, daftar akun, dan pengelolaan buku lewat API.",
    stack: ["Flutter", "Dart"],
    repo: gh("ammarbook_mobile"),
  },
  {
    slug: "kiosmedia",
    name: "KiosMedia",
    year: 2026,
    kind: "Mobile",
    summary: "Aplikasi Android untuk membaca berita kiosmedia.com. Terbit di Google Play setelah uji tertutup 14 hari dengan 12 penguji.",
    stack: ["Flutter", "Dart"],
    repo: gh("KiosMedia-Appilcation_amr"),
  },
  {
    slug: "primajasa",
    name: "Primajasa",
    year: 2026,
    kind: "Mobile",
    summary:
      "Aplikasi permintaan suku cadang bus “satu pintu” yang menghubungkan operator bus dan gudang.",
    stack: ["Flutter", "Dart", "Firebase"],
    repo: gh("Primajasa-Bus-App_amr"),
  },
  {
    slug: "clicgame",
    name: "Clicgame",
    year: 2026,
    kind: "Web",
    summary: "Permainan adu cepat multipemain: host membuka sesi, pemain menekan tombol, semuanya lewat WebSocket.",
    stack: ["Next.js", "TypeScript", "Hono", "WebSocket"],
    repo: gh("clicgame"),
  },
  {
    slug: "peta-partisipasi",
    name: "Peta Partisipasi Politik",
    year: 2026,
    kind: "Web",
    summary: "Peta interaktif aksi dan partisipasi warga Tasikmalaya untuk mata kuliah FISIP.",
    stack: ["JavaScript", "HTML dan CSS"],
    repo: gh("Kelompok5Fisip"),
  },
  {
    slug: "ammarstore",
    name: "AmmarStore",
    year: 2026,
    kind: "Web",
    summary: "Katalog toko untuk mempelajari perbedaan CSR, SSR, dan SSG di Next.js.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    repo: gh("tugaspabp1"),
    demo: "https://tugaspabp1.vercel.app",
  },
  {
    slug: "portofolio-3d",
    name: "Portofolio 3D",
    year: 2026,
    kind: "Grafika 3D",
    summary: "Versi portofolio sebelumnya, dengan model 3D interaktif memakai React Three Fiber.",
    stack: ["Next.js", "TypeScript", "Three.js"],
    repo: gh("Portofolio3D"),
  },
  {
    slug: "porto-azka",
    name: "Portofolio Azka",
    year: 2026,
    kind: "Web",
    summary: "Situs portofolio untuk seorang taruna pelayaran, berisi dokumen dan sertifikat pelautnya.",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    repo: gh("AzkaPorto"),
    demo: "https://azkamdhmtn.vercel.app",
  },
  {
    slug: "komputasi-awan",
    name: "Proyek Komputasi Awan",
    year: 2026,
    kind: "Web",
    summary: "Situs Team 212 tentang membangun server sendiri dengan Proxmox VE, Debian, Nginx, dan Cloudflare Tunnel.",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    repo: gh("komputasiawan"),
  },
  {
    slug: "portofolio-v2",
    name: "Portofolio versi 2",
    year: 2026,
    kind: "Web",
    summary: "Portofolio statis dengan latar partikel, ditulis tanpa framework.",
    stack: ["HTML dan CSS", "JavaScript"],
    repo: gh("Basic-portoV2"),
  },
  {
    slug: "portofolio-v1",
    name: "Portofolio versi 1",
    year: 2025,
    kind: "Web",
    summary: "Portofolio pertama saya, titik awal belajar HTML, CSS, dan JavaScript.",
    stack: ["HTML dan CSS", "JavaScript"],
    repo: gh("Basic-Porto"),
  },
];

export const featured = projects.filter((p) => p.featured);
export const detailed = projects.filter((p) => p.points);

/** Dikelompokkan untuk filter; jumlah proyeknya dihitung dari data di atas. */
export const skillGroups = [
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion"] },
  { name: "Backend dan data", items: ["Supabase", "Firebase", "MySQL", "Express", "Hono", "Python", "FastAPI"] },
  { name: "Mobile dan IoT", items: ["Flutter", "React Native", "ESP32"] },
  { name: "AI dan 3D", items: ["TensorFlow.js", "MediaPipe", "XGBoost", "Prolog", "Three.js", "OpenGL"] },
] as const;

export const otherTools = [
  "Laravel",
  "PHP",
  "Java",
  "PostgreSQL",
  "jaringan MikroTik",
  "Proxmox",
  "Debian Linux",
  "Cloudflare Tunnel",
  "Docker",
  "Figma",
  "Git",
];
