import React from "react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import { History, Award, BookOpen, Users } from "lucide-react";
import Image from "next/image";

export default function SchoolSections() {
  const teachers = [
    { name: "Drs. H. Ahmad Fauzi, M.Pd.", role: "Kepala Sekolah", photo: "/gallery/20103774-4.jpg", desc: "Memimpin arah dan mutu pendidikan sekolah." },
    { name: "Siti Rahmawati, S.Pd.", role: "Wakakurikulum", photo: "/gallery/20103774-5.jpg", desc: "Mengelola kurikulum dan kegiatan belajar mengajar." },
    { name: "Budi Santoso, S.E.", role: "Guru Produktif Perkantoran", photo: "/gallery/20103774-6.jpg", desc: "Praktisi ahli administrasi dan digital office." },
    { name: "Dewi Lestari, S.Pd.", role: "Staf Administrasi & Layanan", photo: "/gallery/20103774-4.jpg", desc: "Mendukung kelancaran operasional harian sekolah." },
  ];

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
                <p>
                  SMKS Muara Indonesia Jakarta didirikan sebagai wujud nyata kepedulian Yayasan Pendidikan Islam Al-Chairiyah Cipinang Muara terhadap pentingnya pendidikan kejuruan yang berkualitas dan berkarakter islami bagi generasi muda.
                </p>
                <p>
                  Berlokasi strategis di Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur, sekolah ini terus berkembang dalam mencetak lulusan terampil di bidang Manajemen Perkantoran yang siap diserap oleh dunia usaha dan dunia industri (DUDI).
                </p>
                <p>
                  Dengan akreditasi A, SMKS Muara Indonesia konsisten meningkatkan mutu fasilitas, tenaga pendidik, serta kurikulum agar selalu relevan dengan perkembangan zaman dan kebutuhan bursa kerja modern.
                </p>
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
              <div className="border border-slate-200/70 p-6 md:p-8 bg-slate-900 text-white rounded-2xl flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-6 w-6 text-emerald-400" />
                  <h3 className="text-xl font-semibold">Visi Sekolah</h3>
                </div>
                <p className="text-slate-300 leading-relaxed italic text-lg">
                  &ldquo;Menjadi lembaga pendidikan kejuruan yang menghasilkan lulusan profesional, berkarakter islami, kompeten di bidangnya, serta mampu bersaing di tingkat nasional maupun global.&rdquo;
                </p>
                <div className="mt-6 text-xs text-slate-400 uppercase tracking-widest">Visi Resmi Sekolah</div>
              </div>
              <div className="border border-slate-200/70 p-6 md:p-8 bg-white rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-6 w-6 text-emerald-600" />
                  <h3 className="text-xl font-semibold text-slate-900">Misi Sekolah</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
                  <li>Menyelenggarakan pembelajaran kejuruan yang bermutu tinggi dan berbasis teknologi.</li>
                  <li>Membentuk peserta didik yang berakhlak mulia, disiplin, dan berlandaskan nilai-nilai islami.</li>
                  <li>Mengembangkan kerja sama strategis dengan dunia usaha dan dunia industri (DUDI).</li>
                  <li>Mendorong kreativitas, inovasi, dan jiwa kewirausahaan mandiri di kalangan siswa.</li>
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
              {teachers.map((item, i) => (
                <div key={i} className="border border-slate-200/70 bg-white shadow-sm overflow-hidden rounded-2xl flex flex-col">
                  <div className="relative aspect-[4/3] w-full bg-slate-100">
                    <Image
                      src={item.photo}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-semibold text-slate-900 text-base mb-1">{item.name}</h3>
                    <p className="text-xs font-medium text-emerald-700 uppercase tracking-wider mb-3">{item.role}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-auto">{item.desc}</p>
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
