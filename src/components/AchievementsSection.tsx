import { getAchievements } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import { Trophy } from "lucide-react";

export default async function AchievementsSection() {
  const achievementsList = await getAchievements();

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
            {achievementsList.map((item, index) => (
              <div key={String(item.id || index)} className="border border-slate-200/70 bg-white p-6 rounded-2xl shadow-sm flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center bg-amber-50 text-amber-700 rounded-xl">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">{String(item.category || "")}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{String(item.year || "")}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{String(item.title || "")}</h3>
                  <p className="text-sm text-slate-600">{String(item.description || "")}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}