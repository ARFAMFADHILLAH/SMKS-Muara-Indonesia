import { getCreativeSpace } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import { Sparkles } from "lucide-react";

export default async function CreativeSpaceSection() {
  const creativeWorks = await getCreativeSpace();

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
            {creativeWorks.map((work, index) => (
              <div key={String(work.id || index)} className="border border-slate-200/70 p-6 rounded-2xl flex flex-col justify-between bg-white shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 uppercase tracking-wider rounded-md">
                      {String(work.category || "")}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 text-lg mb-2">{String(work.title || "")}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{String(work.description || "")}</p>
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