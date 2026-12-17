"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useSiteContent } from "./SiteContentProvider";
import { activeBanners } from "@/lib/site-content";

const defaultSlides: { image: string; imageMobile: string; title: string; link?: string }[] = [
  {
    image: "/prancheta-2.png",
    imageMobile: "/prancheta-7.png",
    title: "MICROCRÉDITO INDIVIDUAL e GRUPO SOLIDÁRIO",
  },
  {
    image: "/prancheta-1.png",
    imageMobile: "/prancheta-5.png",
    title: "MELHOR MICROCRÉDITO DA AMAZÔNIA",
  },
  // {
  //   image: "/prancheta-3.png",
  //   imageMobile: "/prancheta-6.png",
  //   title: "NÃO CAIA EM GOLPES!",
  // },
];

export default function Banner() {
  const { content, now } = useSiteContent();
  const slides = content ? activeBanners(content, now) : defaultSlides;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => { emblaApi.off("select", onSelect); emblaApi.off("reInit", onSelect); };
  }, [emblaApi, onSelect]);

  if (!slides.length) return null;

  return (
    <section className="bg-white text-brand-dark w-full">
      <div className="relative w-full overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 relative">
              <div className="mx-auto w-full">

                {/* Container do Banner Estilo Card */}
                <div className="relative flex w-full flex-col overflow-hidden">

                  {slide.link && <a href={slide.link} className="absolute inset-0 z-10" aria-label="Saiba mais sobre esta campanha" />}
                  {/* Área da Imagem */}
                  <div className="relative w-full">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      width={1920}
                      height={735}
                      sizes="100vw"
                      className="h-auto w-full hidden sm:block"
                      priority={index === 0}
                    />
                    <Image
                      src={slide.imageMobile}
                      alt={slide.title}
                      width={754}
                      height={815}
                      sizes="100vw"
                      className="h-auto w-full block sm:hidden"
                      priority={index === 0}
                    />

                    {/* Overlay sutil em gradiente para dar profundidade à imagem */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Botões de Navegação */}
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/25 sm:left-6"
          onClick={scrollPrev}
          aria-label="Slide anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/25 sm:right-6"
          onClick={scrollNext}
          aria-label="Próximo slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Indicadores (Dots) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 sm:bottom-8">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === selectedIndex ? "w-6 bg-brand-accent" : "w-2 bg-white/50 hover:bg-white/70"
              }`}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Ir para o slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
