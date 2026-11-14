import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Linkedin, Mail, Instagram, GraduationCap, Briefcase } from "lucide-react";
import { getTeacherBySlug, getAllTeacherSlugs } from "@/lib/db";
import SiteNav from "@/components/SiteNav";
import BottomNav from "@/components/BottomNav";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllTeacherSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const teacher = await getTeacherBySlug((await params).slug);
  return {
    title: teacher ? `${teacher.name} | SMKS Muara Indonesia` : "Guru & Staf",
    description: teacher?.bio?.slice(0, 160) || "Profil guru dan staf SMKS Muara Indonesia Jakarta",
  };
}

export default async function TeacherDetailPage({ params }: Props) {
  const { slug } = await params;
  const teacher = await getTeacherBySlug(slug);

  if (!teacher) notFound();

  const socials = teacher.social_media || [];

  return (
    <div className="min-h-screen">
      <SiteNav />
      <main className="pt-16">
        {/* Breadcrumb / Back */}
        <div className="container py-6">
          <a href="#guru-staf" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Dewan Guru & Staf
          </a>
        </div>

        {/* Hero */}
        <section className="bg-slate-50 border-b border-slate-200/70">
          <div className="container py-14 md:py-20">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <div className="relative w-40 h-40 mx-auto mb-6 rounded-2xl overflow-hidden bg-slate-100">
                  <Image
                    src={teacher.photo || "/gallery/20103774-4.jpg"}
                    alt={teacher.name}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">{teacher.name}</h1>
                <p className="mt-2 text-lg text-emerald-700 font-medium">{teacher.title}</p>
                {teacher.nip && (
                  <p className="mt-1 text-sm text-slate-500">{teacher.nip}</p>
                )}
                <span className="mt-2 inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-700 rounded-full">
                  {teacher.category}
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Bio */}
        {teacher.bio && (
          <section className="section">
            <div className="container max-w-3xl">
              <ScrollReveal>
                <div className="mb-8">
                  <SectionLabel>Profil</SectionLabel>
                  <h2 className="text-2xl font-semibold text-slate-900">Tentang</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                  <p>{teacher.bio}</p>
                </div>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* Pendidikan & Pengalaman */}
        {(teacher.education || teacher.experience) && (
          <section className="bg-slate-50 border-y border-slate-200/70">
            <div className="container max-w-3xl">
              <ScrollReveal>
                <div className="grid gap-8 md:grid-cols-2">
                  {teacher.education && (
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/70">
                      <div className="flex items-center gap-3 mb-4">
                        <GraduationCap className="h-6 w-6 text-emerald-600" />
                        <h3 className="text-lg font-semibold text-slate-900">Pendidikan</h3>
                      </div>
                      <p className="text-slate-600">{teacher.education}</p>
                    </div>
                  )}
                  {teacher.experience && (
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/70">
                      <div className="flex items-center gap-3 mb-4">
                        <Briefcase className="h-6 w-6 text-emerald-600" />
                        <h3 className="text-lg font-semibold text-slate-900">Pengalaman</h3>
                      </div>
                      <p className="text-slate-600">{teacher.experience}</p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* Sosial Media */}
        {socials.length > 0 && (
          <section className="section">
            <div className="container max-w-3xl">
              <ScrollReveal>
                <div className="mb-6">
                  <SectionLabel>Kontak</SectionLabel>
                  <h2 className="text-2xl font-semibold text-slate-900">Media Sosial & Kontak</h2>
                </div>
                <div className="flex flex-wrap gap-4">
                  {socials.map((s, i) => (
                    <a
                      key={i}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200/70 bg-white rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      {s.platform === "linkedin" && <Linkedin className="h-4 w-4" />}
                      {s.platform === "email" && <Mail className="h-4 w-4" />}
                      {s.platform === "instagram" && <Instagram className="h-4 w-4" />}
                      <span>{s.platform.charAt(0).toUpperCase() + s.platform.slice(1)}</span>
                    </a>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-sm text-slate-500 md:flex-row">
          <p>SMKS Muara Indonesia Jakarta</p>
          <p>&copy; {new Date().getFullYear()} Yayasan Pendidikan Islam Al-Chairiyah Cipinang Muara.</p>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
}