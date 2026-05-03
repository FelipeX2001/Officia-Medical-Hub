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

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden group">
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative flex-[0_0_100%] min-w-0"
              style={{ height: "clamp(280px, 45vw, 520px)" }}
            >
              <img
                src={slide.url}
                alt={slide.label}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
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
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/60 border border-white/20"
        aria-label="Anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/60 border border-white/20"
        aria-label="Siguiente"
      >
        <ChevronRight size={20} />
      </button>

      <DotsPagination emblaApi={emblaApi} total={slides.length} />
    </div>
  );
}

function DotsPagination({
  emblaApi,
  total,
}: {
  emblaApi: UseEmblaCarouselType[1];
  total: number;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  if (total <= 1) return null;

  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => scrollTo(i)}
          className={`rounded-full transition-all duration-200 ${
            i === selectedIndex
              ? "w-4 h-1.5 bg-white"
              : "w-1.5 h-1.5 bg-white/50 hover:bg-white/80"
          }`}
          aria-label={`Ir a imagen ${i + 1}`}
        />
      ))}
    </div>
  );
}
