import { getAgendas } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

export default async function AgendaSection() {
  const agendas = await getAgendas();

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
            {agendas.map((ag, index) => (
              <div key={String(ag.id || index)} className="border border-slate-200/70 p-6 bg-white rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-block bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 mb-3 rounded-md">
                    {String(ag.date || "")}
                  </div>
                  <h3 className="font-semibold text-slate-900 text-lg mb-2">{String(ag.title || "")}</h3>
                  <p className="text-sm text-slate-600 mb-1">⏰ {String(ag.time || "")}</p>
                  <p className="text-sm text-slate-600">📍 {String(ag.location || "")}</p>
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