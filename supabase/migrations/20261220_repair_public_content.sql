-- Perbaikan konten publik ridhorobbipasi.my.id — 20 Desember 2026
--
-- Jalankan SEKALI di Supabase Dashboard > SQL Editor (project portofolio).
-- Backup dulu: Database > Backups, atau export tabel terkait.
--
-- Masalah yang diperbaiki:
-- 1. Experience/Education/Testimonial/Skill/Social/PageContent berisi sisa
--    template orang lain (Parto.id Jambi, HIMASI UNJA, Bangkit, Amanah,
--    John Doe, timeline pendidikan bergeser, handle sosial salah).
-- 2. Project kosong/tidak terbaca anon sehingga halaman proyek kosong.
-- 3. Award.date bernilai default 2023-01-01 untuk semua sertifikat.
-- 4. Gallery berisi item uji ("Test Insertion Title", example.com).
--
-- Catatan: website sudah diperbaiki di sisi kode (konten terkurasi di
-- common/constants/curated.ts) sehingga tetap benar walau skrip ini belum
-- dijalankan. Skrip ini membersihkan sumber datanya sekalian.

begin;

-- 1) Profil ---------------------------------------------------------------
update public."Profile"
set
  "fullName" = 'Ridho Robbi Pasi',
  username = '@ridhopasii',
  title = 'Mahasiswa Teknik Informatika USU & Pembangun Produk Digital',
  bio = 'Mahasiswa D3 Teknik Informatika Fakultas Vokasi Universitas Sumatera Utara (masuk 2025), berasal dari Dairi, Sumatera Utara, dengan latar pendidikan pesantren. Membangun KampusKITA, website travel Sujai untuk pasar Malaysia, dan seri iklan Video Travel Sumatera. Cita-cita jangka panjang: membangun Mafaza Group, perusahaan teknologi Islami.',
  location = 'Medan, Sumatera Utara, Indonesia',
  email = 'ridhorobbipasi@gmail.com',
  "avatarUrl" = '/profile.webp'
where id = (select min(id) from public."Profile");

-- 2) Hapus sisa template ---------------------------------------------------
delete from public."Experience"
where company ilike any (array['%Parto%', '%HIMASI%', '%Bangkit%', '%Amanah%', '%Eltran%'])
   or location ilike '%Jambi%';

delete from public."Education"
where institution ilike any (array['%Jambi%', '%Brawijaya%'])
   or location ilike '%Jambi%'
   or (institution ilike '%Sumatera Utara%' and coalesce(start_year, 0) < 2025);

delete from public."Testimonial"
where name ilike any (array['%John Doe%', '%Siti Rahma%', '%Budi Santoso%'])
   or role ilike '%Techindo%';

delete from public."Skill"
where lower(trim(name)) in ('macbook pro')
   or id not in (select min(id) from public."Skill" group by lower(trim(name)));

delete from public."Social"
where url ilike '%ridhorobbipasi%'
   or platform ilike any (array['%facebook%', '%tiktok%']);

delete from public."PageContent"
where value ilike any (array[
  '%Jambi%', '%Parto%', '%HIMASI%', '%Software Engineer yang berfokus%',
  '%System Architect%', '%Open to Work%'
]);

delete from public."Gallery"
where title ilike '%test%'
   or description ilike '%testing%'
   or images::text ilike '%example.com%';

update public."Award" set date = null where date::text like '2023-01-01%';

update public."Organization"
set name = 'KAMMI Merah Putih USU', role = 'Anggota'
where name ilike '%KAMMI%';

-- 3) Isi karya nyata -------------------------------------------------------
delete from public."Project"
where slug in ('mitralabs', 'kampuskita', 'sujai-travel', 'video-travel-sumatera', 'smartmeal', 'reel-pkkmb-fv-usu-2025');

insert into public."Project" (title, slug, description, "imageUrl", featured, "demoUrl", "repoUrl", tags, "showOnHome")
values
  ('MitraLabs — Studio Produk Digital', 'mitralabs',
   'Bisnis utama Ridho: studio produk digital di mitralabs.id yang menaungi KampusKITA, Sujai Travel, Video Travel Sumatera, dan portofolio ini.',
   '/images/placeholder.webp', true, 'https://mitralabs.id',
   'https://github.com/ridhopasii',
   'Next.js, React, TypeScript, Supabase, Content Marketing', true),
  ('KampusKITA — Marketplace Mahasiswa USU–Polmed', 'kampuskita',
   'Marketplace mahasiswa USU–Polmed lengkap dengan Open PO, tracking shuttle, berita kampus, dan bot WhatsApp yang mengubah chat menjadi iklan memakai AI.',
   '/images/placeholder.webp', true, 'https://kampuskita.my.id',
   'https://github.com/jualbeliusupolmed-creator',
   'Next.js, React, TypeScript, TailwindCSS, Supabase, PostgreSQL', true),
  ('Sujai Travel — Website Travel Pasar Malaysia', 'sujai-travel',
   'Website travel berbahasa Melayu untuk pasar Malaysia: paket Medan–Danau Toba–Samosir–Berastagi–Bukit Lawang dengan harga Ringgit dan pembayaran DuitNow/Touch ''n Go.',
   '/images/placeholder.webp', true, 'https://sujaitobasumatera.com', null,
   'Next.js, React, TailwindCSS, SEO', true),
  ('Video Travel Sumatera — Iklan Vertikal Pasar Malaysia', 'video-travel-sumatera',
   'Seri iklan video vertikal 9:16 untuk pasar Malaysia: hook teks, montase tamu dengan label lokasi, kartu harga Ringgit, dan end card WhatsApp.',
   '/images/placeholder.webp', true, null, null,
   'CapCut, Remotion, Video Editing, Content Marketing', true),
  ('SmartMeal — Konten Video Edukasi', 'smartmeal',
   'Konten video simulasi dan edukasi seputar uang makan dan perencanaan makan, diproduksi dengan Remotion.',
   '/images/placeholder.webp', true, null, null,
   'Remotion, React, TypeScript, Video Editing', true),
  ('Reel PKKMB FV USU 2025 — Favorite Reels', 'reel-pkkmb-fv-usu-2025',
   'Reel perkenalan PKKMB Fakultas Vokasi USU 2025 yang memenangkan favorite reels, dengan 460 likes dan 120 komentar.',
   '/images/placeholder.webp', false, 'https://www.instagram.com/ridhopasii/', null,
   'Content Creation, Video Editing, Instagram', true);

-- 4) Pendidikan asli -------------------------------------------------------
insert into public."Education" (institution, degree, major, period, description, "showOnHome", "order")
select
  'Universitas Sumatera Utara',
  'Diploma (D3) — Fakultas Vokasi',
  'Teknik Informatika (D3)',
  '2025 - 2028',
  'Mahasiswa D3 Teknik Informatika Fakultas Vokasi Universitas Sumatera Utara, masuk 2025. Berasal dari Dairi, Sumatera Utara, dengan latar pendidikan pesantren.',
  true, 1
where not exists (
  select 1 from public."Education" where institution ilike '%Sumatera Utara%'
);

-- 5) RLS: baca publik untuk tabel etalase ---------------------------------
-- Project tidak terbaca anon adalah penyebab halaman proyek kosong.
do $$
declare
  t text;
begin
  foreach t in array array[
    'Profile', 'Project', 'Article', 'Award', 'Publication', 'Gallery',
    'Service', 'Skill', 'Experience', 'Education', 'Organization',
    'Testimonial', 'Social', 'Link', 'PageContent'
  ]
  loop
    if to_regclass(format('public.%I', t)) is not null then
      execute format('alter table public.%I enable row level security', t);
      execute format('drop policy if exists %I on public.%I', lower(t) || '_public_read', t);
      execute format(
        'create policy %I on public.%I for select to anon, authenticated using (true)',
        lower(t) || '_public_read', t
      );
      execute format('grant select on table public.%I to anon, authenticated', t);
    end if;
  end loop;
end $$;

commit;
