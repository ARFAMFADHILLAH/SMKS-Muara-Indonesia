import { getDocuments } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import { FileDown } from "lucide-react";

export default async function DocumentsSection() {
  const documentsList = await getDocuments();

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
            {documentsList.map((doc, index) => (
              <div key={String(doc.id || index)} className="border border-slate-200/70 bg-white p-5 rounded-2xl shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl">
                    PDF
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base">{String(doc.title || "")}</h3>
                    <p className="text-xs text-slate-500">Ukuran file: {String(doc.file_size || "")}</p>
                  </div>
                </div>
                <a
                  href={String(doc.file_url || "#")}
                  target="_blank"
                  rel="noopener noreferrer"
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