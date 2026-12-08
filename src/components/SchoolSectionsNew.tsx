import { getSchoolProfile, getTeachersStaff } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import { History, Award, BookOpen, Users } from "lucide-react";
import Image from "next/image";

export default async function SchoolSections() {
  const teachers = await getTeachersStaff();
  const profile = await getSchoolProfile();

  return (
    <>
      {/* Sejarah Section */}
      <section id="sejarah" className="py-14 md:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="mb-10 max-w-2xl">
              <SectionLabel>Sejarah</SectionLabel>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Perjalanan Berdirinya Sekolah
              </h2>
              <p className="text-slate-600">
                Sejarah singkat SMKS Muara Indonesia Jakarta di bawah naungan Yayasan Pendidikan Islam Al-Chairiyah.
              </p>
            </div>
            <div className="grid gap-10 pt-4 md:grid-cols-12 items-start">
              <div className="md:col-span-8 space-y-4 text-slate-600 leading-relaxed">
                <p>{String(profile?.history || "")}</p>
              </div>
              <div className="md:col-span-4 border border-slate-200/70 p-6 bg-white shadow-sm rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <History className="h-6 w-6 text-emerald-600" />
                  <h3 className="font-semibold text-slate-900">Tonggak Penting</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="border-b border-slate-100 pb-2">
                    <span className="font-medium text-slate-900 block">Naungan Yayasan</span>
                    YPI Al-Chairiyah Cipinang Muara
                  </li>
                  <li className="border-b border-slate-100 pb-2">
                    <span className="font-medium text-slate-900 block">Status Sekolah</span>
                    Terakreditasi A (Unggul)
                  </li>
                  <li>
                    <span className="font-medium text-slate-900 block">Lokasi</span>
                    Jatinegara, Jakarta Timur
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visi dan Misi Section */}
      <section id="visi-misi" className="py-14 md:py-20 border-b border-slate-200/70 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="mb-10 max-w-2xl">
              <SectionLabel>Visi & Misi</SectionLabel>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Tujuan & Landasan Pendidikan
              </h2>
              <p className="text-slate-600">
                Komitmen SMKS Muara Indonesia Jakarta dalam mencetak lulusan yang profesional, berakhlak mulia, dan siap kerja.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="border border-slate-200/70 p-6 md:p-8 bg-white text-slate-900 rounded-2xl shadow-sm flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-6 w-6 text-emerald-400" />
                  <h3 className="text-xl font-semibold">Visi Sekolah</h3>
                </div>
                <p className="text-slate-600 leading-relaxed italic text-lg">
                  &ldquo;{String(profile?.vision || "")}&rdquo;
                </p>
              </div>
              <div className="border border-slate-200/70 p-6 md:p-8 bg-white rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-6 w-6 text-emerald-600" />
                  <h3 className="text-xl font-semibold text-slate-900">Misi Sekolah</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
                  {String(profile?.mission || "").split('|').map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Dewan Guru & Staf Section */}
      <section id="guru-staf" className="py-14 md:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="mb-10 max-w-2xl">
              <SectionLabel>Dewan Guru & Staf</SectionLabel>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Tenaga Pendidik & Kependidikan
              </h2>
              <p className="text-slate-600">
                Didukung oleh guru profesional dan berpengalaman di bidangnya untuk membimbing siswa mencapai prestasi terbaik.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teachers.map((item, index) => (
                <div key={String(item.id || index)} className="border border-slate-200/70 bg-white shadow-sm overflow-hidden rounded-2xl flex flex-col">
                  <div className="relative aspect-[4/3] w-full bg-slate-100">
                    <Image
                      src={String(item.photo || "/gallery/20103774-4.jpg")}
                      alt={String(item.name || "Guru")}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-semibold text-slate-900 text-base mb-1">{String(item.name || "")}</h3>
                    <p className="text-xs font-medium text-emerald-700 uppercase tracking-wider mb-1">{String(item.title || "")}</p>
                    {item.nip && (
                      <p className="text-xs text-slate-500 mb-3">{String(item.nip)}</p>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed mt-auto mb-4 line-clamp-2">{String(item.description || "")}</p>
                    {item.slug && (
                      <a
                        href={`/guru/${item.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
                      >
                        Lihat Profil Lengkap
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}