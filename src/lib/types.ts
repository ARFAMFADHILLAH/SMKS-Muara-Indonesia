export type SchoolProfile = {
  id: string;
  school_name: string;
  tagline: string | null;
  accreditation: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  total_students: number;
  total_teachers: number;
  total_classrooms: number;
  total_laboratories: number;
  total_study_groups: number;
  land_area: string;
  electrical_power: string;
  history: string | null;
  vision: string | null;
  mission: string | null;
  curriculum_description: string | null;
  principal_name: string | null;
  principal_greeting: string | null;
  principal_message: string | null;
  principal_photo: string | null;
  principal_facts: { label: string; value: string }[] | null;
  ppdb_wave_1: string | null;
  ppdb_wave_2: string | null;
  ppdb_requirements: string | null;
  ppdb_contact: string | null;
  created_at: string;
  updated_at: string;
};

export type TeacherStaff = {
  id: string;
  name: string;
  title: string;
  category: string;
  photo: string | null;
  description: string | null;
  order_index: number;
  slug: string | null;
  bio: string | null;
  education: string | null;
  experience: string | null;
  social_media: { platform: string; url: string }[] | null;
  nip: string | null;
  created_at: string;
};

export type Facility = {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  capacity: string | null;
  order_index: number;
  created_at: string;
};

export type Extracurricular = {
  id: string;
  name: string;
  description: string | null;
  schedule: string | null;
  icon_name: string | null;
  image: string | null;
  order_index: number;
  created_at: string;
};

export type Achievement = {
  id: string;
  title: string;
  category: string | null;
  year: string;
  description: string | null;
  image: string | null;
  created_at: string;
};

export type CreativeSpace = {
  id: string;
  title: string;
  author: string | null;
  category: string | null;
  description: string | null;
  image: string | null;
  created_at: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  content: string | null;
  image: string | null;
  is_featured: boolean;
  published_at: string;
  created_at: string;
};

export type Gallery = {
  id: string;
  title: string;
  category: string | null;
  image_url: string;
  order_index: number;
  created_at: string;
};

export type Document = {
  id: string;
  title: string;
  file_size: string | null;
  file_url: string;
  download_count: number;
  created_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  content: string;
  photo: string | null;
  rating: number;
  is_featured: boolean;
  created_at: string;
};

export type Agenda = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string | null;
  order_index: number;
  created_at: string;
};