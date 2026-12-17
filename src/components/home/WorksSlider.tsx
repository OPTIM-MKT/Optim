import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { products } from "@/constants/ProductsSlider";

import "swiper/css";
import "swiper/css/effect-fade";

interface WorksSliderProps {
  title: string;
  ariaLabel: string;
}

export default function WorksSlider({ title, ariaLabel }: WorksSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-canvas" aria-label={ariaLabel}>
      <div className="section-shell section-pad">
        <h2 className="heading-lg max-w-[16ch]">{title}</h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <ul className="flex flex-col justify-center max-lg:order-2">
            {products.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={product.id} className="border-b border-line">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => swiperRef.current?.slideTo(index)}
                    className={`flex w-full cursor-pointer items-center gap-4 py-5 text-left font-display text-xl leading-tight font-bold tracking-tight transition-colors duration-200 md:text-2xl ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-3 shrink-0 rounded-full bg-strategic transition-[width] duration-300 ease-fluid ${
                        isActive ? "w-8" : "w-3 opacity-35"
                      }`}
                    />
                    {product.name}
                  </button>
                </li>
              );
            })}
          </ul>

          <Swiper
            modules={[A11y, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={600}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            className="aspect-4/3 w-full rounded-2xl md:aspect-16/10"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <img
                  src={product.image.src}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
