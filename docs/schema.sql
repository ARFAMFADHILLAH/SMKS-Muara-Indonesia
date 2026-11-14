-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. School Profiles (Identitas, Statistik, Sejarah, Visi Misi Sekolah)
create table public.school_profiles (
    id uuid default uuid_generate_v4() primary key,
    school_name text not null default 'SMKS Muara Indonesia Jakarta',
    tagline text,
    accreditation text default 'A',
    address text,
    phone text,
    email text,
    total_students int default 318,
    total_teachers int default 16,
    total_classrooms int default 21,
    total_laboratories int default 2,
    total_study_groups int default 11,
    land_area text default '6.000 m²',
    electrical_power text default '41.500 VA',
    history text,
    vision text,
    mission text,
    curriculum_description text,
    principal_name text default 'Drs. H. Ahmad Fauzi, M.Pd.',
    principal_greeting text default 'Assalamu''alaikum warahmatullahi wabarakatuh.',
    principal_message text,
    principal_photo text,
    principal_facts jsonb,
    ppdb_wave_1 text,
    ppdb_wave_2 text,
    ppdb_requirements text,
    ppdb_contact text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Teachers & Staff (Dewan Guru & Staf Kependidikan)
create table public.teachers_staff (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    title text not null,
    category text not null,
    photo text,
    description text,
    order_index int default 0,
    slug text unique,
    bio text,
    education text,
    experience text,
    social_media jsonb,
    nip text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Facilities (Sarana & Prasarana)
create table public.facilities (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    description text,
    image text,
    capacity text,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Extracurriculars (Ekstrakurikuler)
create table public.extracurriculars (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    description text,
    schedule text,
    icon_name text,
    image text,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Achievements (Prestasi Siswa)
create table public.achievements (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    category text,
    year text not null,
    description text,
    image text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Creative Space / Student Works (Ruang Kreatif & Karya Siswa)
create table public.creative_space (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    author text,
    category text,
    description text,
    image text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Posts (Berita, Artikel, & Informasi)
create table public.posts (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    slug text unique not null,
    category text not null,
    excerpt text,
    content text,
    image text,
    is_featured boolean default false,
    published_at timestamp with time zone default timezone('utc'::text, now()) not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Agendas (Agenda Kegiatan Sekolah)
create table public.agendas (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    date text not null,
    time text not null,
    location text not null,
    description text,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. Galleries (Galeri Foto Dokumentasi)
create table public.galleries (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    category text,
    image_url text not null,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. Documents & Downloads (Dokumen & Unduhan Resmi)
create table public.documents (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    file_size text,
    file_url text not null,
    download_count int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. Testimonials (Testimoni Alumni, Orang Tua, Siswa)
create table public.testimonials (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    role text not null,
    content text not null,
    photo text,
    rating int default 5,
    is_featured boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS (Row Level Security) on all tables
alter table public.school_profiles enable row level security;
alter table public.teachers_staff enable row level security;
alter table public.facilities enable row level security;
alter table public.extracurriculars enable row level security;
alter table public.achievements enable row level security;
alter table public.creative_space enable row level security;
alter table public.posts enable row level security;
alter table public.agendas enable row level security;
alter table public.galleries enable row level security;
alter table public.documents enable row level security;
alter table public.testimonials enable row level security;

-- Public Read Policies
create policy "Public Read school_profiles" on public.school_profiles for select using (true);
create policy "Public Read teachers_staff" on public.teachers_staff for select using (true);
create policy "Public Read facilities" on public.facilities for select using (true);
create policy "Public Read extracurriculars" on public.extracurriculars for select using (true);
create policy "Public Read achievements" on public.achievements for select using (true);
create policy "Public Read creative_space" on public.creative_space for select using (true);
create policy "Public Read posts" on public.posts for select using (true);
create policy "Public Read agendas" on public.agendas for select using (true);
create policy "Public Read galleries" on public.galleries for select using (true);
create policy "Public Read documents" on public.documents for select using (true);
create policy "Public Read testimonials" on public.testimonials for select using (true);

-- Admin CRUD Policies
create policy "Admin All school_profiles" on public.school_profiles for all using (auth.role() = 'authenticated');
create policy "Admin All teachers_staff" on public.teachers_staff for all using (auth.role() = 'authenticated');
create policy "Admin All facilities" on public.facilities for all using (auth.role() = 'authenticated');
create policy "Admin All extracurriculars" on public.extracurriculars for all using (auth.role() = 'authenticated');
create policy "Admin All achievements" on public.achievements for all using (auth.role() = 'authenticated');
create policy "Admin All creative_space" on public.creative_space for all using (auth.role() = 'authenticated');
create policy "Admin All posts" on public.posts for all using (auth.role() = 'authenticated');
create policy "Admin All agendas" on public.agendas for all using (auth.role() = 'authenticated');
create policy "Admin All galleries" on public.galleries for all using (auth.role() = 'authenticated');
create policy "Admin All documents" on public.documents for all using (auth.role() = 'authenticated');
create policy "Admin All testimonials" on public.testimonials for all using (auth.role() = 'authenticated');
