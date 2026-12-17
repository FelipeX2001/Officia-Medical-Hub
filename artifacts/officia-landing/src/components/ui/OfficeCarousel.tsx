import { useCallback, useState, useEffect } from "react";
import useEmblaCarousel, { UseEmblaCarouselType } from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Slide {
  url: string;
  label: string;
  premium?: boolean;
}

interface OfficeCarouselProps {
  slides: Slide[];
}

export default function OfficeCarousel({ slides }: OfficeCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", dragFree: false },
    [Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const getSlideClass = (i: number) => {
    const prev = (selectedIndex - 1 + slides.length) % slides.length;
    const next = (selectedIndex + 1) % slides.length;
    if (i === selectedIndex) return "scale-100 opacity-100 z-10";
    if (i === prev || i === next) return "scale-95 opacity-70 z-0";
    return "scale-90 opacity-40 z-0";
  };

  return (
    <div className="relative w-full group">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y gap-3">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`relative min-w-0 shrink-0 rounded-2xl overflow-hidden transition-all duration-[400ms] ease-in-out
                flex-[0_0_100%] md:flex-[0_0_60%]
                ${getSlideClass(index)}`}
              style={{ height: "clamp(260px, 38vw, 480px)" }}
            >
              <div className="absolute inset-0 z-0 flex items-center justify-center bg-[#F4F1EA] px-6 text-center text-primary/70">
                <div>
                  <p className="font-semibold">{slide.label}</p>
                  <p className="mt-1 text-sm">Fotografía no disponible</p>
                </div>
              </div>
              <img
                src={slide.url}
                alt={slide.label}
                className="relative z-10 w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 z-30">
                {slide.premium ? (
                  <span className="inline-flex items-center gap-1.5 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    <Star size={11} className="fill-white" />
                    {slide.label}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20">
                    {slide.label}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/60 border border-white/20 z-20"
        aria-label="Anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/60 border border-white/20 z-20"
        aria-label="Siguiente"
      >
        <ChevronRight size={20} />
      </button>

      <DotsPagination emblaApi={emblaApi} total={slides.length} selectedIndex={selectedIndex} />
    </div>
  );
}

function DotsPagination({
  emblaApi,
  total,
  selectedIndex,
}: {
  emblaApi: UseEmblaCarouselType[1];
  total: number;
  selectedIndex: number;
}) {
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  if (total <= 1) return null;

  return (
    <div className="mt-4 flex justify-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => scrollTo(i)}
          className={`rounded-full transition-all duration-200 ${
            i === selectedIndex
              ? "w-4 h-1.5 bg-[#0A192F]"
              : "w-1.5 h-1.5 bg-[#0A192F]/30 hover:bg-[#0A192F]/60"
          }`}
          aria-label={`Ir a imagen ${i + 1}`}
        />
      ))}
    </div>
  );
}
