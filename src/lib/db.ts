import { supabase } from "@/lib/supabase";

export async function getSchoolProfile() {
  const { data } = await supabase.from("school_profiles").select("*").limit(1).single();
  return data;
}

export async function getTeachersStaff() {
  const { data } = await supabase.from("teachers_staff").select("*").order("order_index", { ascending: true });
  return data || [];
}

export async function getTeacherBySlug(slug: string) {
  const { data } = await supabase.from("teachers_staff").select("*").eq("slug", slug).single();
  return data;
}

export async function getAllTeacherSlugs() {
  const { data } = await supabase.from("teachers_staff").select("slug").not("slug", "is", null);
  return data?.map(d => d.slug).filter(Boolean) || [];
}

export async function getFacilities() {
  const { data } = await supabase.from("facilities").select("*").order("order_index", { ascending: true });
  return data || [];
}

export async function getExtracurriculars() {
  const { data } = await supabase.from("extracurriculars").select("*").order("order_index", { ascending: true });
  return data || [];
}

export async function getAchievements() {
  const { data } = await supabase.from("achievements").select("*").order("created_at", { ascending: false });
  return data || [];
}

export async function getCreativeSpace() {
  const { data } = await supabase.from("creative_space").select("*").order("created_at", { ascending: false });
  return data || [];
}

export async function getPosts() {
  const { data } = await supabase.from("posts").select("*").order("published_at", { ascending: false });
  return data || [];
}

export async function getGalleries() {
  const { data } = await supabase.from("galleries").select("*").order("order_index", { ascending: true });
  return data || [];
}

export async function getDocuments() {
  const { data } = await supabase.from("documents").select("*").order("created_at", { ascending: false });
  return data || [];
}

export async function getTestimonials() {
  const { data } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
  return data || [];
}

export async function getAgendas() {
  const { data } = await supabase.from("agendas").select("*").order("order_index", { ascending: true });
  return data || [];
}
