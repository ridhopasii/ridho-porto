// Konten publik terkurasi Ridho Robbi Pasi.
//
// Latar belakang: sebagian tabel Supabase (Experience, Education,
// Organization, Testimonial, Skill, Social, PageContent) masih berisi sisa
// template orang lain, dan tabel Project tidak terbaca anon (kosong/RLS).
// Supaya pengunjung tidak pernah melihat data template atau halaman kosong,
// halaman publik memakai data terkurasi ini sebagai sumber utama/fallback.
// Data Supabase tetap dipakai untuk blog, pencapaian, layanan, dan galeri
// setelah disaring. Perbarui file ini bila fakta Ridho berubah.

export const CURATED_PROFILE = {
  id: 1,
  fullName: "Ridho Robbi Pasi",
  username: "@ridhopasii",
  title: "Pendiri MitraLabs & Mahasiswa Teknik Informatika USU",
  bio: "Pendiri MitraLabs (mitralabs.id) dan mahasiswa D3 Teknik Informatika Fakultas Vokasi Universitas Sumatera Utara (masuk 2025), berasal dari Dairi, Sumatera Utara, dengan latar pendidikan pesantren. Lewat MitraLabs membangun KampusKITA, website travel Sujai untuk pasar Malaysia, dan seri iklan Video Travel Sumatera. Portofolio ini berada di bawah MitraLabs; cita-cita jangka panjangnya Mafaza Group, perusahaan teknologi Islami.",
  location: "Medan, Sumatera Utara, Indonesia",
  email: "ridhorobbipasi@gmail.com",
  avatarUrl: "/profile.webp",
  heroImage: null as string | null,
  cvLink: null as string | null,
  // Nomor WhatsApp bisnis belum dikonfirmasi Ridho — sengaja dikosongkan.
  whatsappUrl: null as string | null,
};

export interface CuratedProject {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  link_demo: string | null;
  link_github: string | null;
  stacks: string[];
  is_show: boolean;
  is_featured: boolean;
}

export const CURATED_PROJECTS: CuratedProject[] = [
  {
    id: 9000,
    title: "MitraLabs — Studio Produk Digital",
    slug: "mitralabs",
    description:
      "Bisnis utama Ridho: studio produk digital di mitralabs.id yang menaungi KampusKITA, Sujai Travel, Video Travel Sumatera, dan portofolio ini.",
    content:
      "MitraLabs adalah bisnis utama yang didirikan Ridho Robbi Pasi. Di bawah MitraLabs berjalan KampusKITA (marketplace mahasiswa USU–Polmed), website travel Sujai untuk pasar Malaysia, seri iklan Video Travel Sumatera, serta layanan website, video, dan desain untuk klien. Portofolio ridhorobbipasi.my.id berada di bawah MitraLabs.",
    image: "/images/placeholder.webp",
    link_demo: "https://mitralabs.id",
    link_github: "https://github.com/ridhopasii",
    stacks: ["Next.js", "React", "TypeScript", "Supabase", "Content Marketing"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 9001,
    title: "KampusKITA — Marketplace Mahasiswa USU–Polmed",
    slug: "kampuskita",
    description:
      "Marketplace mahasiswa USU–Polmed lengkap dengan Open PO, tracking shuttle, berita kampus, dan bot WhatsApp yang mengubah chat menjadi iklan memakai AI.",
    content:
      "KampusKITA adalah ekosistem digital mahasiswa Universitas Sumatera Utara dan Politeknik Negeri Medan: marketplace jual-beli, Open PO, tracking shuttle kampus, dan berita kampus. Bot WhatsApp-nya membaca chat penjual lalu mengubahnya menjadi iklan terstruktur memakai AI. Stack: Next.js 14 di Vercel, gateway WhatsApp Baileys di VPS, Supabase, Gemini 2.5 Flash untuk membaca chat menjadi iklan, pembayaran QRIS, dan PWA. Skala kode website ±53 ribu baris dengan 459 commit.",
    image: "/images/placeholder.webp",
    link_demo: "https://kampuskita.my.id",
    link_github: "https://github.com/jualbeliusupolmed-creator",
    stacks: ["Next.js", "React", "TypeScript", "TailwindCSS", "Supabase", "Baileys", "Gemini AI"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 9002,
    title: "Sujai Travel — Website Travel Pasar Malaysia",
    slug: "sujai-travel",
    description:
      "Website travel berbahasa Melayu untuk pasar Malaysia: paket Medan–Danau Toba–Samosir–Berastagi–Bukit Lawang dengan harga Ringgit dan pembayaran DuitNow/Touch 'n Go.",
    content:
      "Sujai adalah website travel Sumatera untuk pelancong Malaysia. Paket perjalanan Medan, Danau Toba, Samosir, Berastagi, dan Bukit Lawang ditampilkan dalam Bahasa Melayu dengan harga Ringgit, opsi pembayaran DuitNow dan Touch 'n Go, serta CTA WhatsApp. Fokusnya: membuat pelancong Malaysia mudah memahami paket dan langsung menghubungi admin.",
    image: "/images/placeholder.webp",
    link_demo: "https://sujaitobasumatera.com",
    link_github: null,
    stacks: ["Next.js", "React", "TailwindCSS", "SEO"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 9003,
    title: "Video Travel Sumatera — Iklan Vertikal Pasar Malaysia",
    slug: "video-travel-sumatera",
    description:
      "Seri iklan video vertikal 9:16 untuk pasar Malaysia: hook teks, montase tamu dengan label lokasi, kartu harga Ringgit, dan end card WhatsApp.",
    content:
      "Seri iklan travel vertikal untuk TikTok/Reels pasar Malaysia. Formatnya konsisten: hook teks berbahasa Melayu, montase tamu dengan label lokasi wisata Sumatera, kartu harga dalam Ringgit, lalu end card logo dan WhatsApp. Episode 09 menjadi standar produksi (beat-synced dengan speed ramp) dan episode 10 \"Tersenyum Lagi\" selesai pada Desember 2026.",
    image: "/images/placeholder.webp",
    link_demo: null,
    link_github: null,
    stacks: ["CapCut", "Remotion", "Video Editing", "Content Marketing"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 9004,
    title: "SmartMeal — Konten Video Edukasi",
    slug: "smartmeal",
    description:
      "Konten video simulasi dan edukasi seputar uang makan dan perencanaan makan, diproduksi dengan Remotion.",
    content:
      "SmartMeal adalah seri konten video edukasi yang memvisualkan simulasi uang makan dan perencanaan makan anak kos/mahasiswa. Diproduksi secara programatik dengan Remotion, lengkap dengan subtitle dan ikon pendukung.",
    image: "/images/placeholder.webp",
    link_demo: null,
    link_github: null,
    stacks: ["Remotion", "React", "TypeScript", "Video Editing"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 9005,
    title: "Reel PKKMB FV USU 2025 — Favorite Reels",
    slug: "reel-pkkmb-fv-usu-2025",
    description:
      "Reel perkenalan PKKMB Fakultas Vokasi USU 2025 yang memenangkan favorite reels, dengan 460 likes dan 120 komentar.",
    content:
      "Konten perkenalan mahasiswa baru pada PKKMB Fakultas Vokasi USU 2025. Reel ini menjadi pemenang favorite reels PKKMB FV USU 2025 dan meraih 460 likes serta 120 komentar di Instagram @ridhopasii.",
    image: "/images/placeholder.webp",
    link_demo: "https://www.instagram.com/ridhopasii/",
    link_github: null,
    stacks: ["Content Creation", "Video Editing", "Instagram"],
    is_show: true,
    is_featured: false,
  },
];

export const CURATED_CAREERS = [
  {
    position: "Founder",
    company: "MitraLabs",
    logo: null as string | null,
    location: "Medan, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Part-time",
    start_date: "2026-04",
    end_date: null as string | null,
    industry: "Digital Products & Creative Services",
    link: "https://mitralabs.id",
    slug: "founder-mitralabs",
    responsibilities: [
      "Mendirikan dan memimpin MitraLabs (mitralabs.id), studio produk digital yang menaungi KampusKITA, Sujai Travel, dan Video Travel Sumatera.",
      "Menghubungkan kebutuhan bisnis klien dengan produksi website, video, dan desain.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
  {
    position: "Staf Ekraf",
    company: "BEM USU",
    logo: null as string | null,
    location: "Medan, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Organization",
    start_date: "2026-01",
    end_date: null as string | null,
    industry: "Student Organization",
    link: null as string | null,
    slug: "staf-ekraf-bem-usu",
    responsibilities: [
      "Staf Ekonomi Kreatif BEM Universitas Sumatera Utara periode 2026/27.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
  {
    position: "Staf Fotografi",
    company: "Gekrafs",
    logo: null as string | null,
    location: "Medan, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Organization",
    start_date: "2026-07",
    end_date: null as string | null,
    industry: "Creative Economy",
    link: null as string | null,
    slug: "staf-fotografi-gekrafs",
    responsibilities: [
      "Staf fotografi Gerakan Ekonomi Kreatif Nasional (Gekrafs) sejak Juli 2026.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
  {
    position: "Anggota",
    company: "KAMMI Merah Putih USU",
    logo: null as string | null,
    location: "Medan, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Organization",
    start_date: "2026-01",
    end_date: null as string | null,
    industry: "Student Organization",
    link: "https://www.instagram.com/kammimerahputihusu/",
    slug: "anggota-kammi-merah-putih-usu",
    responsibilities: [
      "Anggota KAMMI Merah Putih Universitas Sumatera Utara.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
  {
    position: "Anggota",
    company: "HIPMI PT Sumut",
    logo: null as string | null,
    location: "Medan, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Organization",
    start_date: "2026-01",
    end_date: null as string | null,
    industry: "Entrepreneurship",
    link: null as string | null,
    slug: "anggota-hipmi-pt-sumut",
    responsibilities: [
      "Anggota HIPMI Perguruan Tinggi Sumatera Utara; sebelumnya demisioner HIPMI PT USU.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
  {
    position: "Anggota",
    company: "HIMTI FV USU",
    logo: null as string | null,
    location: "Medan, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Organization",
    start_date: "2025-08",
    end_date: null as string | null,
    industry: "Student Organization",
    link: null as string | null,
    slug: "anggota-himti-fv-usu",
    responsibilities: [
      "Anggota Himpunan Mahasiswa Teknik Informatika Fakultas Vokasi USU.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
  {
    position: "Secretary",
    company: "LPTQ Dairi",
    logo: null as string | null,
    location: "Sidikalang, Dairi, Sumatera Utara, Indonesia",
    location_type: "Onsite" as const,
    type: "Organization",
    start_date: "2025-04",
    end_date: "2025-05",
    industry: "Religious Organization",
    link: null as string | null,
    slug: "secretary-lptq-dairi",
    responsibilities: [
      "Membantu administrasi dan kesekretariatan Lembaga Pengembangan Tilawatil Qur'an Kabupaten Dairi.",
    ],
    lessons_learned: [] as string[],
    impact: [] as string[],
    isShow: true,
  },
];

export const CURATED_EDUCATION = [
  {
    school: "Universitas Sumatera Utara",
    major: "Teknik Informatika (D3)",
    logo: "",
    location: "Medan, Sumatera Utara, Indonesia",
    degree: "Diploma (D3) — Fakultas Vokasi",
    start_year: 2025,
    end_year: 2028,
    link: "https://www.usu.ac.id",
    slug: "d3-teknik-informatika-fv-usu",
    description:
      "Mahasiswa D3 Teknik Informatika Fakultas Vokasi Universitas Sumatera Utara, masuk 2025. Berasal dari Dairi, Sumatera Utara, dengan latar pendidikan pesantren. Fokus membangun produk web, konten video komersial, dan fondasi Mafaza Group.",
  },
];

export const CURATED_ORGANIZATIONS = [
  {
    name: "BEM USU",
    role: "Staf Ekraf",
    period: "2026/27",
    description: "Staf Ekonomi Kreatif Badan Eksekutif Mahasiswa Universitas Sumatera Utara.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "bem-usu",
    order: 1,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "Gekrafs",
    role: "Staf Fotografi",
    period: "Jul 2026 – Sekarang",
    description: "Staf fotografi Gerakan Ekonomi Kreatif Nasional (Gekrafs).",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "gekrafs",
    order: 2,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "KAMMI Merah Putih USU",
    role: "Anggota",
    period: "2026 – Sekarang",
    description: "Anggota KAMMI Merah Putih Universitas Sumatera Utara.",
    website: "https://www.instagram.com/kammimerahputihusu/",
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "kammi-merah-putih-usu",
    order: 1,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "HIPMI PT Sumut",
    role: "Anggota",
    period: "2026 – Sekarang",
    description:
      "Anggota HIPMI Perguruan Tinggi Sumatera Utara; demisioner HIPMI PT USU.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "hipmi-pt-sumut",
    order: 2,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "HIMTI FV USU",
    role: "Anggota",
    period: "2025 – Sekarang",
    description:
      "Himpunan Mahasiswa Teknik Informatika Fakultas Vokasi Universitas Sumatera Utara.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "himti-fv-usu",
    order: 3,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "GDG USU",
    role: "Member",
    period: "2025 – Sekarang",
    description: "Google Developer Groups Universitas Sumatera Utara.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "gdg-usu",
    order: 4,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "YRI Sumut",
    role: "Staff Entrepreneur",
    period: "2025 – Sekarang",
    description: "Youth Ranger Indonesia Sumatera Utara.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "yri-sumut",
    order: 5,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "ID Community Medan",
    role: "Anggota",
    period: "2025 – Sekarang",
    description: "Komunitas pengelola domain .id di Medan.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "id-community-medan",
    order: 6,
    showOnHome: true,
    images: [] as string[],
  },
  {
    name: "LPTQ Dairi",
    role: "Secretary",
    period: "Apr – Mei 2025",
    description:
      "Lembaga Pengembangan Tilawatil Qur'an Kabupaten Dairi, Sidikalang.",
    website: null as string | null,
    logoUrl: null as string | null,
    proofUrl: null as string | null,
    slug: "lptq-dairi",
    order: 7,
    showOnHome: true,
    images: [] as string[],
  },
];

export const CURATED_SKILLS = [
  { id: 1, name: "Next.js", icon: "SiNextdotjs", background: "" },
  { id: 2, name: "React", icon: "SiReact", background: "" },
  { id: 3, name: "TypeScript", icon: "SiTypescript", background: "" },
  { id: 4, name: "Tailwind CSS", icon: "SiTailwindcss", background: "" },
  { id: 5, name: "Laravel", icon: "SiLaravel", background: "" },
  { id: 6, name: "Go", icon: "SiGo", background: "" },
  { id: 7, name: "Supabase", icon: "SiSupabase", background: "" },
  { id: 8, name: "PostgreSQL", icon: "SiPostgresql", background: "" },
  { id: 9, name: "Figma", icon: "SiFigma", background: "" },
  { id: 10, name: "Photoshop", icon: "SiAdobephotoshop", background: "" },
  { id: 11, name: "Canva", icon: "SiCanva", background: "" },
  { id: 12, name: "CapCut", icon: "TbScissors", background: "" },
  { id: 13, name: "Remotion", icon: "SiReact", background: "" },
  { id: 14, name: "Git & GitHub", icon: "SiGithub", background: "" },
];

export const CURATED_SERVICES = [
  {
    id: "curated-video-travel",
    title: "Video Iklan Travel Pasar Malaysia",
    description:
      "Paket video vertikal 9:16 siap posting untuk TikTok/Reels: hook Bahasa Melayu, montase destinasi, kartu harga Ringgit, dan end card WhatsApp.",
    icon: "TbVideo",
    order: 1,
  },
  {
    id: "curated-website",
    title: "Website & Landing Page",
    description:
      "Website dan landing page Next.js yang cepat dan siap jualan untuk bisnis, UMKM, travel, sekolah, dan personal branding.",
    icon: "TbWorld",
    order: 2,
  },
  {
    id: "curated-logo",
    title: "Desain Logo UMKM",
    description:
      "Desain logo untuk UMKM mulai Rp150.000, termasuk arahan visual yang konsisten untuk media sosial dan materi promosi.",
    icon: "TbPalette",
    order: 3,
  },
  {
    id: "curated-uiux",
    title: "UI/UX & Konten Media Sosial",
    description:
      "Desain antarmuka, poster, dan konten media sosial yang rapi dan selaras dengan identitas brand.",
    icon: "TbLayoutDashboard",
    order: 4,
  },
];

// Tautan sosial terverifikasi (TikTok @ridhopasii dikonfirmasi Ridho
// 2026-12-20); WhatsApp bisnis belum dikonfirmasi.
export const CURATED_SOCIALS = [
  {
    id: 1,
    platform: "instagram",
    title: "Instagram",
    url: "https://www.instagram.com/ridhopasii/",
    icon: "BsInstagram",
    is_show: true,
  },
  {
    id: 2,
    platform: "threads",
    title: "Threads",
    url: "https://www.threads.com/@ridhopasii",
    icon: "BsThreads",
    is_show: true,
  },
  {
    id: 3,
    platform: "linkedin",
    title: "LinkedIn",
    url: "https://id.linkedin.com/in/ridhopasii",
    icon: "BsLinkedin",
    is_show: true,
  },
  {
    id: 4,
    platform: "github",
    title: "GitHub",
    url: "https://github.com/ridhopasii",
    icon: "BsGithub",
    is_show: true,
  },
  {
    id: 7,
    platform: "tiktok",
    title: "TikTok",
    url: "https://www.tiktok.com/@ridhopasii",
    icon: "BsTiktok",
    is_show: true,
  },
  {
    id: 5,
    platform: "fastwork",
    title: "Fastwork",
    url: "https://fastwork.id/user/ridhopasii",
    icon: "TbBriefcase",
    is_show: true,
  },
  {
    id: 6,
    platform: "gmail",
    title: "Email",
    url: "mailto:ridhorobbipasi@gmail.com",
    icon: "SiGmail",
    is_show: true,
  },
];

export const CURATED_LINKS = [
  { id: 1, title: "Instagram @ridhopasii", url: "https://www.instagram.com/ridhopasii/", type: "social" as const },
  { id: 2, title: "Threads @ridhopasii", url: "https://www.threads.com/@ridhopasii", type: "social" as const },
  { id: 3, title: "LinkedIn", url: "https://id.linkedin.com/in/ridhopasii", type: "social" as const },
  { id: 4, title: "KampusKITA", url: "https://kampuskita.my.id", type: "portfolio" as const },
  { id: 5, title: "Sujai Travel", url: "https://sujaitobasumatera.com", type: "portfolio" as const },
  { id: 6, title: "GitHub", url: "https://github.com/ridhopasii", type: "social" as const },
  { id: 9, title: "MitraLabs", url: "https://mitralabs.id", type: "portfolio" as const },
  { id: 10, title: "TikTok @ridhopasii", url: "https://www.tiktok.com/@ridhopasii", type: "social" as const },
  { id: 7, title: "Fastwork — Jasa Desain Logo UMKM", url: "https://fastwork.id/user/ridhopasii", type: "other" as const },
  { id: 8, title: "Email", url: "mailto:ridhorobbipasi@gmail.com", type: "other" as const },
];

// Penanda sisa template yang tidak boleh tampil ke pengunjung.
export const TEMPLATE_MARKERS = [
  "parto.id",
  "himasi",
  "universitas jambi",
  "unja",
  "jambi",
  "bangkit academy",
  "amanah corp",
  "amanah karya",
  "eltran",
  "john doe",
  "siti rahma",
  "budi santoso",
  "techindo",
  "satriaaxel",
  "satria axel",
  "universitas brawijaya",
  "sman 1 malang",
  "tanjung jabung",
  "macbook pro",
];

export const containsTemplateMarker = (value: unknown): boolean => {
  if (value == null) return false;
  const text = JSON.stringify(value).toLowerCase();
  return TEMPLATE_MARKERS.some((marker) => text.includes(marker));
};
