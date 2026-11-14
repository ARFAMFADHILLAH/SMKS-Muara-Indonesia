"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import type { Gallery } from "@/lib/types";
import { SkeletonGallery } from "@/components/Skeleton";

const autoplayOptions = { delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true };

export default function SchoolGallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay(autoplayOptions)]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGalleries() {
      const { data } = await supabase.from("galleries").select("*").order("order_index", { ascending: true });
      if (data) setGalleries(data);
      setLoading(false);
    }
    fetchGalleries();
  }, []);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setSlideCount(emblaApi.scrollSnapList().length);
    setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi, galleries]);

  if (loading) return <SkeletonGallery />;

  if (galleries.length === 0) return null;

  return (
    <div className="relative">
      <div className="overflow-hidden border border-slate-200/70" ref={emblaRef}>
        <div className="flex">
          {galleries.map((item, index) => (
            <div
              className="relative min-w-0 flex-[0_0_88%] sm:flex-[0_0_58%] md:flex-[0_0_45%] lg:flex-[0_0_32%]"
              key={item.id}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 639px) 88vw, (max-width: 767px) 58vw, (max-width: 1023px) 45vw, 32vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/60 to-transparent p-4 md:p-6">
                <span className="text-sm text-white/90">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 border border-slate-200/70 bg-white p-2 transition hover:bg-slate-50 md:left-4"
        aria-label="Gambar sebelumnya"
      >
        <ChevronLeft className="h-4 w-4 text-slate-900" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 border border-slate-200/70 bg-white p-2 transition hover:bg-slate-50 md:right-4"
        aria-label="Gambar berikutnya"
      >
        <ChevronRight className="h-4 w-4 text-slate-900" />
      </button>

      <div className="mt-4 flex items-center gap-2">
        {Array.from({ length: slideCount }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`h-1.5 w-6 transition-colors ${index === selectedIndex ? "bg-amber-500" : "bg-slate-300"}`}
            aria-label={`Tampilkan slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
