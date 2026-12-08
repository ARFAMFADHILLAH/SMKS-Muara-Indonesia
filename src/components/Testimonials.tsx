import { Star } from "lucide-react";
import { getTestimonials } from "@/lib/db";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=SMKS+Muara+Indonesia+Jakarta+Jl.+Cipinang+Muara+III+Kav.+PLN";

export default async function Testimonials() {
  const testimonials = await getTestimonials();

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, index) => (
          <div
            key={String(t.id || index)}
            className="border border-slate-200/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
          >
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star
                  key={s}
                  className={`h-4 w-4 ${
                    s < Number(t.rating || 5) ? "fill-amber-500 text-amber-500" : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">"{String(t.content || "")}"</p>
            <div>
              <p className="text-sm font-medium text-slate-900">{String(t.name || "")}</p>
              <p className="text-xs text-slate-500">{String(t.role || "")}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
          <span className="font-medium text-slate-900">4,7</span> dari 31 ulasan Google
        </span>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-900 underline underline-offset-4 hover:text-emerald-700"
        >
          Lihat semua ulasan di Google Maps
        </a>
      </div>
    </div>
  );
}