import { createClient } from "@libsql/client";
import type {
  SchoolProfile,
  TeacherStaff,
  Facility,
  Extracurricular,
  Achievement,
  CreativeSpace,
  Post,
  Gallery,
  Document,
  Testimonial,
  Agenda,
} from "./types";

const url = process.env.TURSO_DATABASE_URL || process.env.NEXT_PUBLIC_TURSO_DATABASE_URL || "";
const authToken = process.env.TURSO_AUTH_TOKEN || process.env.NEXT_PUBLIC_TURSO_AUTH_TOKEN || "";

export const db = createClient({
  url,
  authToken,
});

export async function getSchoolProfile(): Promise<SchoolProfile | null> {
  const result = await db.execute("SELECT * FROM school_profiles LIMIT 1");
  return (result.rows[0] as unknown as SchoolProfile) || null;
}

export async function getTeachersStaff(): Promise<TeacherStaff[]> {
  const result = await db.execute("SELECT * FROM teachers_staff ORDER BY order_index ASC");
  return result.rows as unknown as TeacherStaff[];
}

export async function getTeacherBySlug(slug: string): Promise<TeacherStaff | null> {
  const result = await db.execute({
    sql: "SELECT * FROM teachers_staff WHERE slug = ? LIMIT 1",
    args: [slug],
  });
  return (result.rows[0] as unknown as TeacherStaff) || null;
}

export async function getAllTeacherSlugs(): Promise<string[]> {
  const result = await db.execute("SELECT slug FROM teachers_staff WHERE slug IS NOT NULL");
  return result.rows.map(d => d.slug as string).filter(Boolean);
}

export async function getFacilities(): Promise<Facility[]> {
  const result = await db.execute("SELECT * FROM facilities ORDER BY order_index ASC");
  return result.rows as unknown as Facility[];
}

export async function getExtracurriculars(): Promise<Extracurricular[]> {
  const result = await db.execute("SELECT * FROM extracurriculars ORDER BY order_index ASC");
  return result.rows as unknown as Extracurricular[];
}

export async function getAchievements(): Promise<Achievement[]> {
  const result = await db.execute("SELECT * FROM achievements ORDER BY created_at DESC");
  return result.rows as unknown as Achievement[];
}

export async function getCreativeSpace(): Promise<CreativeSpace[]> {
  const result = await db.execute("SELECT * FROM creative_space ORDER BY created_at DESC");
  return result.rows as unknown as CreativeSpace[];
}

export async function getPosts(): Promise<Post[]> {
  const result = await db.execute("SELECT * FROM posts ORDER BY published_at DESC");
  return result.rows as unknown as Post[];
}

export async function getGalleries(): Promise<Gallery[]> {
  const result = await db.execute("SELECT * FROM galleries ORDER BY order_index ASC");
  return result.rows as unknown as Gallery[];
}

export async function getDocuments(): Promise<Document[]> {
  const result = await db.execute("SELECT * FROM documents ORDER BY created_at DESC");
  return result.rows as unknown as Document[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const result = await db.execute("SELECT * FROM testimonials ORDER BY created_at DESC");
  return result.rows as unknown as Testimonial[];
}

export async function getAgendas(): Promise<Agenda[]> {
  const result = await db.execute("SELECT * FROM agendas ORDER BY order_index ASC");
  return result.rows as unknown as Agenda[];
}
