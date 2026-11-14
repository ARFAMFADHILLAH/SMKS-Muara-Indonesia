-- Real Data Seed for SMKS Muara Indonesia Jakarta

-- 1. School Profile
insert into public.school_profiles (
    school_name,
    tagline,
    accreditation,
    address,
    phone,
    email,
    total_students,
    total_teachers,
    total_classrooms,
    total_laboratories,
    total_study_groups,
    land_area,
    electrical_power,
    history,
    vision,
    mission,
    curriculum_description,
    principal_name,
    principal_greeting,
    principal_message,
    principal_photo,
    principal_facts,
    ppdb_wave_1,
    ppdb_wave_2,
    ppdb_requirements,
    ppdb_contact
) values (
    'SMKS Muara Indonesia Jakarta',
    'Wujudkan masa depan karier yang profesional',
    'A',
    'Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur',
    '021-8500965',
    'muaraindonesia965@yahoo.co.id',
    318,
    16,
    21,
    2,
    11,
    '6.000 m²',
    '41.500 VA',
    'SMKS Muara Indonesia Jakarta didirikan sebagai wujud nyata kepedulian Yayasan Pendidikan Islam Al-Chairiyah Cipinang Muara terhadap pentingnya pendidikan kejuruan yang berkualitas dan berkarakter islami bagi generasi muda. Berlokasi strategis di Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur, sekolah ini terus berkembang dalam mencetak lulusan terampil di bidang Manajemen Perkantoran yang siap diserap oleh dunia usaha dan dunia industri (DUDI). Dengan akreditasi A, SMKS Muara Indonesia konsisten meningkatkan mutu fasilitas, tenaga pendidik, serta kurikulum agar selalu relevan dengan perkembangan zaman dan kebutuhan bursa kerja modern.',
    'Menjadi lembaga pendidikan kejuruan yang menghasilkan lulusan profesional, berkarakter islami, kompeten di bidangnya, serta mampu bersaing di tingkat nasional maupun global.',
    'Menyelenggarakan pembelajaran kejuruan yang bermutu tinggi dan berbasis teknologi.|Membentuk peserta didik yang berakhlak mulia, disiplin, dan berlandaskan nilai-nilai islami.|Mengembangkan kerja sama strategis dengan dunia usaha dan dunia industri (DUDI).|Mendorong kreativitas, inovasi, dan jiwa kewirausahaan mandiri di kalangan siswa.',
    'Kurikulum SMK Merdeka dengan sistem pembelajaran 5 hari penuh untuk membentuk lulusan yang terampil dan siap kerja.',
    'Drs. H. Ahmad Fauzi, M.Pd.',
    'Assalamu''alaikum warahmatullahi wabarakatuh.',
    'Selamat datang di SMKS Muara Indonesia Jakarta. Kami menyiapkan siswa yang siap bekerja, berkarakter, dan percaya diri.',
    '/gallery/20103774-4.jpg',
    '[{"label": "Akreditasi", "value": "A"}, {"label": "Masa jabatan", "value": "20-"}, {"label": "Lembaga", "value": "Yayasan Al-Chairiyah"}]'::jsonb,
    '1 Oktober - 30 November 2026',
    '1 Desember 2026 - 15 Januari 2027',
    'Fotokopi rapor, akta lahir, dan KK',
    '021-8500965 (08.00-14.00 WIB)'
);

-- 2. Teachers & Staff
insert into public.teachers_staff (name, title, category, photo, description, order_index, slug, bio, education, experience, social_media, nip) values
('Drs. H. Ahmad Fauzi, M.Pd.', 'Kepala Sekolah', 'Struktural', '/gallery/20103774-4.jpg', 'Memimpin arah dan mutu pendidikan sekolah.', 1,
'drs-h-ahmad-fauzi-mpd',
'Memiliki pengalaman lebih dari 20 tahun di dunia pendidikan. Pernah menjabat sebagai Wakasek Kurikulum dan Guru BK sebelum ditunjuk sebagai Kepala Sekolah pada tahun 2015. Beliau aktif dalam pengembangan kurikulum SMK Merdeka dan kerjasama dengan Dunia Usaha/Dunia Industri (DUDI).',
'S1 Pendidikan Administrasi Perkantoran (UNJ), S2 Manajemen Pendidikan (UNJ)',
'Kepala Sekolah SMKS Muara Indonesia (2015-sekarang), Wakasek Kurikulum (2010-2015), Guru BK (2005-2010)',
'[{"platform": "linkedin", "url": "https://linkedin.com/in/ahmadfauzi"}, {"platform": "email", "url": "mailto:kepsek@smksmi.sch.id"}]'::jsonb,
'NIP-001'),
('Siti Rahmawati, S.Pd.', 'Wakakurikulum', 'Produktif', '/gallery/20103774-5.jpg', 'Mengelola kurikulum dan kegiatan belajar mengajar.', 2,
'siti-rahmawati-spd',
'Pendidik berpengalaman di bidang administrasi perkantoran. Memiliki dedikasi tinggi dalam pengembangan pembelajaran berbasis proyek dan penilaian otentik. Aktif sebagai narasumber workshop kurikulum merdeka tingkat provinsi.',
'S1 Pendidikan Administrasi Perkantoran (UNJ), Sertifikasi Pendidik',
'Wakasek Kurikulum SMKS Muara Indonesia (2018-sekarang), Guru Produktif Administrasi Perkantoran (2012-2018)',
'[{"platform": "linkedin", "url": "https://linkedin.com/in/sitirahmawati"}, {"platform": "email", "url": "mailto:wakakurikulum@smksmi.sch.id"}]'::jsonb,
'NIP-002'),
('Budi Santoso, S.E.', 'Guru Produktif Perkantoran', 'Produktif', '/gallery/20103774-6.jpg', 'Praktisi ahli administrasi dan digital office.', 3,
'budi-santoso-se',
'Praktisi administrasi perkantoran dengan background keuangan. Mengajar mata pelajaran Administrasi Perkantoran Modern, Korespondensi, dan Teknologi Perkantoran. Memiliki sertifikasi Microsoft Office Specialist (MOS) dan Google Workspace.',
'S1 Akuntansi (Universitas Trisakti), Sertifikasi MOS Master, Google Workspace Certified',
'Guru Produktif SMKS Muara Indonesia (2016-sekarang), Staf Administrasi PT. XYZ (2012-2016)',
'[{"platform": "linkedin", "url": "https://linkedin.com/in/budisantoso"}, {"platform": "instagram", "url": "https://instagram.com/budi.santoso"}, {"platform": "email", "url": "mailto:budi.santoso@smksmi.sch.id"}]'::jsonb,
'NIP-003'),
('Dewi Lestari, S.Pd.', 'Staf Administrasi & Layanan', 'Normada', '/gallery/20103774-4.jpg', 'Mendukung kelancaran operasional harian sekolah.', 4,
'dewi-lestari-spd',
'Tenaga kependidikan yang teliti dan service-oriented. Bertanggung jawab pada administrasi kepegawaian, layanan orang tua/wali murid, dan pengelolaan data siswa. Memiliki kemampuan komunikasi yang baik dan menguasai sistem informasi sekolah.',
'D3 Administrasi Negara (STAN), Pelatihan Manajemen Arsip Digital',
'Staf Administrasi SMKS Muara Indonesia (2019-sekarang), Admin Kepegawaian SMA Negeri 12 Jakarta (2016-2019)',
'[{"platform": "email", "url": "mailto:dewi.lestari@smksmi.sch.id"}]'::jsonb,
'NIP-004');

-- 3. Facilities
insert into public.facilities (name, description, capacity, image, order_index) values
('Ruang Kelas Teori & Praktik', 'Ruang kelas representatif ber-AC dengan fasilitas belajar modern dan nyaman.', '30 Siswa / Kelas', '/gallery/20103774-4.jpg', 1),
('Laboratorium Komputer & Perkantoran', 'Dilengkapi perangkat PC terbaru dan software simulasi perkantoran digital terkini.', '40 Unit Komputer', '/gallery/20103774-5.jpg', 2),
('Perpustakaan Sekolah', 'Koleksi buku lengkap, referensi akademik, dan ruang baca yang kondusif.', '50 Pengunjung', '/gallery/20103774-6.jpg', 3);

-- 4. Extracurriculars
insert into public.extracurriculars (name, description, schedule, icon_name, order_index) values
('Rohis / IPDA', 'Kajian keislaman dan pembiasaan akhlak di lingkungan kerja.', 'Latihan rutin mingguan', 'BookOpen', 1),
('Pramuka', 'Pembentukan kedisiplinan, kemandirian, dan kepemimpinan siswa.', 'Latihan rutin mingguan', 'ShieldCheck', 2),
('PMR', 'Keterampilan pertolongan pertama dan kegiatan sosial kemasyarakatan.', 'Latihan rutin mingguan', 'HeartHandshake', 3),
('Pencak Silat', 'Pembinaan fisik, keberanian, dan sportivitas lewat seni bela diri.', '2x latihan per minggu', 'Users', 4),
('Futsal', 'Pembinaan teknik dan strategi bermain beregu untuk tim sekolah.', '2x latihan per minggu', 'Goal', 5),
('Basket', 'Latihan fisik, kerja sama tim, dan pengembangan mental yang sehat.', '2x latihan per minggu', 'Dumbbell', 6),
('Kaligrafi', 'Keterampilan menulis Arab sebagai mutu menulis yang terampil.', '1x latihan per minggu', 'Palette', 7),
('Choir & Marching Band', 'Latihan vokal dan ansambel musik untuk memperkaya seni sekolah.', '1x latihan per minggu', 'Music', 8);

-- 5. Achievements
insert into public.achievements (title, category, year, description, image) values
('Juara 1 Lomba Ketrampilan Administrasi Perkantoran', 'Akademik', '2026', 'Prestasi membanggakan tingkat kota dalam keahlian tata kelola perkantoran.', '/gallery/20103774-4.jpg'),
('Juara 2 Kejuaraan Pencak Silat Antar Pelajar', 'Non-Akademik', '2025', 'Kejuaraan pencak silat tingkat Provinsi DKI Jakarta.', '/gallery/20103774-5.jpg'),
('Juara Harapan 1 Lomba Kompetensi Siswa (LKS)', 'Akademik', '2025', 'Kompetisi keterampilan siswa SMK tingkat wilayah Jakarta Timur.', '/gallery/20103774-6.jpg'),
('Juara 3 Kompetisi Futsal Pelajar se-Jakarta Timur', 'Non-Akademik', '2025', 'Turnamen futsal antar SMK se-Jakarta Timur.', '/gallery/20103774-4.jpg');

-- 6. Creative Space
insert into public.creative_space (title, author, category, description, image) values
('Inovasi Arsip Digital Perkantoran', 'Siswa Kelas XII MP', 'Proyek Siswa', 'Sistem pengarsipan dokumen berbasis web yang dikembangkan oleh siswa kelas XII sebagai proyek akhir.', '/gallery/20103774-4.jpg'),
('Pameran Kewirausahaan Siswa', 'Siswa Kelas XI MP', 'Kreativitas', 'Pameran produk wirausaha mandiri hasil praktik mata pelajaran kewirausahaan dan administrasi bisnis.', '/gallery/20103774-5.jpg'),
('Buletin & Majalah Dinding Sekolah', 'Tim Jurnalistik Siswa', 'Jurnalistik', 'Kumpulan karya tulis, puisi, dan artikel opini karya tim jurnalistik siswa SMKS Muara Indonesia.', '/gallery/20103774-6.jpg');

-- 7. Posts
insert into public.posts (title, slug, category, excerpt, content, image, is_featured, published_at) values
('Pendaftaran PPDB Tahun Ajaran 2026/2027 Telah Dibuka', 'pendaftaran-ppdb-2026-2027', 'PPDB', 'Pendaftaran peserta didik baru telah dibuka untuk tahun ajaran 2026/2027. Kuota terbatas dan dapat diisi lebih awal melalui pendaftaran online atau langsung ke sekolah.', 'Pendaftaran peserta didik baru telah dibuka untuk tahun ajaran 2026/2027. Kuota terbatas dan dapat diisi lebih awal melalui pendaftaran online atau langsung ke sekolah.', '/gallery/20103774-4.jpg', true, '2026-10-15 00:00:00+00'),
('Siswa SMKS Muara Indonesia Raih Juara Lomba Keterampilan', 'siswa-raih-juara-lomba-keterampilan', 'Prestasi', 'Tim Manajemen Perkantoran meraih juara pada lomba keterampilan administrasi perkantoran tingkat nasional.', 'Tim Manajemen Perkantoran meraih juara pada lomba keterampilan administrasi perkantoran tingkat nasional.', '/gallery/20103774-5.jpg', false, '2026-10-02 00:00:00+00'),
('Workshop Teknologi Perkantoran Digital', 'workshop-teknologi-perkantoran-digital', 'Kegiatan', 'Praktisi perkantoran digital berbagi penggunaan tools terbaru bagi siswa kelas XI.', 'Praktisi perkantoran digital berbagi penggunaan tools terbaru bagi siswa kelas XI.', '/gallery/20103774-6.jpg', false, '2026-09-20 00:00:00+00'),
('Pengambilan Rapor dan Konsultasi Wali Murid', 'pengambilan-rapor-dan-konsultasi-wali-murid', 'Informasi', 'Pengambilan rapor dilaksanakan serentak pada 27 September 2026. Wali murid dapat berkonsultasi dengan wali kelas.', 'Pengambilan rapor dilaksanakan serentak pada 27 September 2026. Wali murid dapat berkonsultasi dengan wali kelas pada jam yang telah ditentukan.', '/gallery/20103774-4.jpg', false, '2026-09-12 00:00:00+00');

-- 8. Agendas
insert into public.agendas (title, date, time, location, description, order_index) values
('Ujian Tengah Semester (UTS) Gasal', '15 - 20 November 2026', '07.30 - 13.00 WIB', 'Ruang Kelas SMKS Muara Indonesia', 'Ujian Tengah Semester Gasal tahun ajaran 2026/2027.', 1),
('Workshop Kearsipan Digital Bersama Industri', '5 Desember 2026', '09.00 - selesai', 'Aula Sekolah', 'Workshop dan pelatihan langsung bersama praktisi dunia kerja.', 2),
('Penerimaan Rapor Semester Gasal', '20 Desember 2026', '08.00 - 11.30 WIB', 'Masing-masing Kelas', 'Pembagian hasil belajar siswa semester gasal.', 3);

-- 9. Galleries
insert into public.galleries (title, category, image_url, order_index) values
('Suasana kegiatan SMKS Muara Indonesia Jakarta', 'Kegiatan Belajar', '/gallery/20103774-4.jpg', 1),
('Aktivitas siswa SMKS Muara Indonesia Jakarta', 'Aktivitas Siswa', '/gallery/20103774-5.jpg', 2),
('Lingkungan sekolah SMKS Muara Indonesia Jakarta', 'Lingkungan Sekolah', '/gallery/20103774-6.jpg', 3);

-- 10. Documents
insert into public.documents (title, file_size, file_url, download_count) values
('Brosur PPDB 2026/2027', '2.4 MB', '#', 120),
('Formulir Pendaftaran Siswa Baru', '1.1 MB', '#', 85),
('Kalender Akademik Tahun Ajaran 2026/2027', '1.8 MB', '#', 64),
('Panduan Tata Tertib Sekolah', '1.5 MB', '#', 42);

-- 11. Testimonials (Website real data - 3 item generik)
insert into public.testimonials (name, role, content, photo, rating, is_featured) values
('Nama Siswa', 'Alumni Manajemen Perkantoran', 'Belajar di SMKS Muara Indonesia membekali saya keterampilan perkantoran yang langsung terpakai saat bekerja.', '/gallery/20103774-4.jpg', 5, true),
('Nama Orang Tua', 'Wali Murid', 'Guru-gurunya komunikatif dan lingkungan sekolahnya mendukung pembentukan karakter anak.', '/gallery/20103774-5.jpg', 5, true),
('Nama Siswa', 'Siswa Kelas XI', 'Fasilitas lab dan praktiknya membantu saya memahami materi administrasi perkantoran dengan lebih mudah.', '/gallery/20103774-6.jpg', 4, true);
