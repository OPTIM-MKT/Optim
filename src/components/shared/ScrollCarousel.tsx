import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

export type ServiceItem = {
  title: string;
  summary: string;
  image: string;
  how: string[];
};

interface ScrollCarouselProps {
  items: ServiceItem[];
  ariaLabel: string;
  contactHref: string;
  contactLabel: string;
}

export default function ScrollCarousel({
  items,
  ariaLabel,
  contactHref,
  contactLabel,
}: ScrollCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const numItems = items?.length || 0;

  // Transform scroll progress to horizontal translation
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(100 / numItems) * (numItems - 1)}%`],
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (numItems <= 1) return;
    const index = Math.round(latest * (numItems - 1));
    setActiveIndex(index);
  });

  if (!items || numItems === 0) return null;

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      aria-label={ariaLabel}
      style={{ height: `${numItems * 80}vh` }}
    >
      {/* Contenedor fijo mientras se recorre la sección */}
      <div className="dot-grid sticky top-18 flex h-[calc(100svh-4.5rem)] w-full flex-col justify-center overflow-hidden bg-panel">
        <div
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
          aria-hidden="true"
        >
          {items.map((item, i) => (
            <span
              key={item.title}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                activeIndex === i ? "w-7 bg-strategic" : "w-2 bg-ink/25"
              }`}
            />
          ))}
        </div>

        <motion.div
          style={{ x, width: `${numItems * 100}%` }}
          className="flex h-full items-center"
        >
          {items.map((service) => (
            <article
              key={service.title}
              style={{ width: `${100 / numItems}%` }}
              className="h-full"
            >
              <div className="section-shell grid h-full content-center items-center gap-7 pb-14 lg:grid-cols-2 lg:gap-20">
                <img
                  src={service.image}
                  alt=""
                  className="max-h-[26svh] w-full rounded-2xl object-cover lg:aspect-square lg:max-h-[62svh]"
                  loading="lazy"
                />

                <div>
                  <h3 className="text-3xl md:text-5xl">{service.title}</h3>
                  <p className="lead mt-4 text-sub md:mt-6">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-2 md:mt-7 md:space-y-3">
                    {service.how.map((item) => (
                      <li key={item} className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 -translate-y-px rounded-full bg-strategic"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button href={contactHref} size="lg" className="mt-7 md:mt-9">
                    {contactLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
