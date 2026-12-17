import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, EffectFade, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  description: string;
}

interface TestimonioSliderProps {
  items: TestimonialItem[];
  ariaLabel: string;
  labels: { branch: string; prev: string; next: string };
}

export default function TestimonioSlider({
  items,
  ariaLabel,
  labels,
}: TestimonioSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div role="group" aria-label={ariaLabel}>
      <Swiper
        modules={[A11y, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={500}
        rewind
        autoHeight={false}
        pagination={{ clickable: true, el: ".testimonial-dots" }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className="h-auto!">
            <figure className="grid h-full gap-8 rounded-2xl bg-panel p-8 md:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)] md:gap-14 md:p-14">
              <blockquote className="font-display text-2xl leading-snug font-semibold tracking-tight text-ink md:text-4xl md:leading-[1.25]">
                “{item.description}”
              </blockquote>
              <figcaption className="flex items-center gap-5 md:flex-col md:items-start md:justify-end">
                <img
                  src={item.image}
                  alt=""
                  className="size-20 shrink-0 rounded-full bg-white object-contain p-2.5 md:size-32 md:p-4"
                  loading="lazy"
                />
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-ink">
                    {item.name}
                  </p>
                  <p>{item.role}</p>
                  <p className="mt-2 text-sm text-sub">
                    {labels.branch} {item.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-6 flex items-center justify-between">
        <div className="testimonial-dots swiper-dots flex w-auto! gap-2" />
        <div className="flex gap-3">
          <Button
            variant="simple"
            className="w-12 px-0!"
            aria-label={labels.prev}
            icon={<FiArrowLeft />}
            onClick={() => swiperRef.current?.slidePrev()}
          />
          <Button
            className="w-12 px-0!"
            aria-label={labels.next}
            icon={<FiArrowRight />}
            onClick={() => swiperRef.current?.slideNext()}
          />
        </div>
      </div>
    </div>
  );
}
