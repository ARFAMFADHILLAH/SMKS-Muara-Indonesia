"use client";

import { useState, useEffect, useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

export default function Denah3DSection() {
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const handleLoad = () => setLoading(false);
    iframe.addEventListener("load", handleLoad);
    const timeout = setTimeout(() => setLoading(false), 8000);
    return () => {
      iframe.removeEventListener("load", handleLoad);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section id="denah-3d" className="section bg-slate-50">
      <div className="container">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <SectionLabel>Denah 3D</SectionLabel>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Diorama 3D Interaktif Tata Ruang Sekolah
            </h2>
            <p className="text-slate-600">
              Jelajahi denah sekolah SMKS Muara Indonesia Jakarta dalam tampilan 3D low-poly interaktif.
              Seret untuk memutar, scroll untuk zoom, klik bangunan untuk info detail.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative aspect-[16/10] w-full max-w-6xl mx-auto">
            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-slate-200/70 bg-white">
              <iframe
                ref={iframeRef}
                src="/denah-smks-muara-indonesia-3d.html"
                title="Denah 3D SMKS Muara Indonesia Jakarta"
                className="w-full h-full border-0"
                allowFullScreen
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
                allow="accelerometer; gyroscope; touch"
                loading="lazy"
              />
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/95 backdrop-blur-sm z-10 transition-opacity duration-300 rounded-2xl">
                  <div className="text-center">
                    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-700 font-medium">Memuat diorama 3D...</p>
                    <p className="text-sm text-slate-500 mt-1">Menginisialisasi Three.js & aset 3D</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}