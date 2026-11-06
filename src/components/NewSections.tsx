import React from "react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import { Sparkles, Trophy, FileDown } from "lucide-react";

export function CreativeSpaceSection() {
  const creativeWorks = [
    {
      title: "Inovasi Arsip Digital Perkantoran",
      category: "Proyek Siswa",
      desc: "Sistem pengarsipan dokumen berbasis web yang dikembangkan oleh siswa kelas XII sebagai proyek akhir.",
      date: "Oktober 2026",
    },
    {
      title: "Pameran Kewirausahaan Siswa",
      category: "Kreativitas",
      desc: "Pameran produk wirausaha mandiri hasil praktik mata pelajaran kewirausahaan dan administrasi bisnis.",
      date: "September 2026",
    },
    {
      title: "Buletin & Majalah Dinding Sekolah",
      category: "Jurnalistik",
      desc: "Kumpulan karya tulis, puisi, dan artikel opini karya tim jurnalistik siswa SMKS Muara Indonesia.",
      date: "Agustus 2026",
    },
  ];

  return (
    <section id="ruang-kreatif" className="py-14 md:py-20 border-b border-slate-200/70 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <SectionLabel>Ruang Kreatif</SectionLabel>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Karya & Inovasi Siswa
            </h2>
            <p className="text-slate-600">
              Wadah unjuk kreativitas, proyek inovatif, dan hasil karya cipta peserta didik SMKS Muara Indonesia Jakarta.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {creativeWorks.map((work, i) => (
              <div key={i} className="border border-slate-200/70 p-6 rounded-2xl flex flex-col justify-between bg-white shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 uppercase tracking-wider rounded-md">
                      {work.category}
                    </span>
                    <span className="text-xs text-slate-400">{work.date}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 text-lg mb-2">{work.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{work.desc}</p>
                </div>
                <div className="border-t border-slate-100 pt-4 flex items-center gap-2 text-sm font-medium text-emerald-700">
                  <Sparkles className="h-4 w-4" />
                  <span>Karya Unggulan Siswa</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function AchievementsSection() {
  const achievementsList = [
    { title: "Juara 1 Lomba Ketrampilan Administrasi Perkantoran", level: "Tingkat Kota / Wilayah", year: "2026", category: "Akademik" },
    { title: "Juara 2 Kejuaraan Pencak Silat Antar Pelajar", level: "Tingkat Provinsi DKI Jakarta", year: "2025", category: "Non-Akademik" },
    { title: "Juara Harapan 1 Lomba Kompetensi Siswa (LKS)", level: "Tingkat Kota Administrasi", year: "2025", category: "Akademik" },
    { title: "Juara 3 Kompetisi Futsal Pelajar se-Jakarta Timur", level: "Tingkat Kota", year: "2025", category: "Non-Akademik" },
  ];

  return (
    <section id="prestasi" className="py-14 md:py-20 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <SectionLabel>Prestasi</SectionLabel>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Prestasi & Penghargaan Siswa
            </h2>
            <p className="text-slate-600">
              Deretan prestasi gemilang yang diraih oleh siswa-siswi SMKS Muara Indonesia di berbagai ajang kompetisi.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {achievementsList.map((item, i) => (
              <div key={i} className="border border-slate-200/70 bg-white p-6 rounded-2xl shadow-sm flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center bg-amber-50 text-amber-700 rounded-xl">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">{item.category}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{item.year}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.level}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function AgendaSection() {
  const agendas = [
    { title: "Ujian Tengah Semester (UTS) Gasal", date: "15 - 20 November 2026", time: "07.30 - 13.00 WIB", location: "Ruang Kelas SMKS Muara Indonesia" },
    { title: "Workshop Kearsipan Digital Bersama Industri", date: "5 Desember 2026", time: "09.00 - selesai", location: "Aula Sekolah" },
    { title: "Penerimaan Rapor Semester Gasal", date: "20 Desember 2026", time: "08.00 - 11.30 WIB", location: "Masing-masing Kelas" },
  ];

  return (
    <section id="agenda" className="py-14 md:py-20 border-b border-slate-200/70 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <SectionLabel>Agenda</SectionLabel>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Agenda Kegiatan Sekolah
            </h2>
            <p className="text-slate-600">
              Jadwal kegiatan penting, acara akademik, dan kegiatan kesiswaan mendatang.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {agendas.map((ag, i) => (
              <div key={i} className="border border-slate-200/70 p-6 bg-white rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-block bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 mb-3 rounded-md">
                    {ag.date}
                  </div>
                  <h3 className="font-semibold text-slate-900 text-lg mb-2">{ag.title}</h3>
                  <p className="text-sm text-slate-600 mb-1">⏰ {ag.time}</p>
                  <p className="text-sm text-slate-600">📍 {ag.location}</p>
                </div>
                <div className="border-t border-slate-100 pt-4 mt-4 text-xs font-medium text-emerald-700 uppercase tracking-wider">
                  Agenda Resmi Sekolah
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function DocumentsSection() {
  const documentsList = [
    { title: "Brosur PPDB 2026/2027", size: "2.4 MB", type: "PDF" },
    { title: "Formulir Pendaftaran Siswa Baru", size: "1.1 MB", type: "PDF" },
    { title: "Kalender Akademik Tahun Ajaran 2026/2027", size: "1.8 MB", type: "PDF" },
    { title: "Panduan Tata Tertib Sekolah", size: "1.5 MB", type: "PDF" },
  ];

  return (
    <section id="dokumen" className="py-14 md:py-20 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <SectionLabel>Dokumen</SectionLabel>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Dokumen & Unduhan Resmi
            </h2>
            <p className="text-slate-600">
              Unduh brosur, formulir pendaftaran, kalender akademik, dan dokumen informasi penting sekolah.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {documentsList.map((doc, i) => (
              <div key={i} className="border border-slate-200/70 bg-white p-5 rounded-2xl shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl">
                    {doc.type}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base">{doc.title}</h3>
                    <p className="text-xs text-slate-500">Ukuran file: {doc.size}</p>
                  </div>
                </div>
                <a
                  href="#kontak"
                  className="inline-flex items-center gap-1.5 bg-slate-900 px-3.5 py-2 text-xs font-medium text-white rounded-xl transition-colors hover:bg-emerald-700"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Unduh</span>
                </a>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
