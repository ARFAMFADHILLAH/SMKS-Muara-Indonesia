import { getExtracurriculars } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

const iconMap: Record<string, any> = {
  BookOpen: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.523 5.754 19 7.5 19s3.332.477 4.5 1.253v-13z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  ShieldCheck: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  HeartHandshake: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
  Users: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Goal: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>,
  Dumbbell: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V5zM8 8a1 1 0 000 2h8a1 1 0 100-2H8zm-2 6a1 1 0 011-1h10a1 1 0 110 2H7a1 1 0 01-1-1z" /></svg>,
  Palette: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 01-4-4v-4a4 4 0 118 0v4" /></svg>,
  Music: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2" /></svg>,
};

export default async function ExtracurricularSection() {
  const extracurriculars = await getExtracurriculars();

  return (
    <section id="ekstrakurikuler" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl md:mb-14">
            <SectionLabel>Ekstrakurikuler</SectionLabel>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Kegiatan di luar kelas
            </h2>
            <p className="text-slate-600">
              Selain pembelajaran di kelas, siswa dapat mengembangkan minat, bakat, dan karakter
              melalui kegiatan ekstrakurikuler yang dikelola sekolah.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {extracurriculars.map((item, index) => (
              <div
                key={String(item.id || index)}
                className="group flex h-full flex-col border border-slate-200/70 bg-white p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center border border-emerald-600/30 bg-emerald-600/10 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  {iconMap[String(item.icon_name || "")] ? iconMap[String(item.icon_name || "")]() : null}
                </div>
                <h3 className="mb-2 text-base font-semibold text-slate-900">{String(item.name || "")}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">{String(item.description || "")}</p>
                <p className="mt-auto border-t border-slate-100 pt-3 text-xs uppercase tracking-[0.15em] text-slate-500">
                  {String(item.schedule || "")}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}