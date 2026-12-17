import { useRef, useState } from "react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import starChrome from "@/assets/brand/star-chrome.svg";
import starSignal from "@/assets/brand/star-signal.svg";
import orbit from "@/assets/brand/orbit.svg";

import "swiper/css";
import "swiper/css/pagination";

export interface HeroSlide {
  theme: "ink" | "light";
  art: "star" | "orbit" | "nor";
  label: string;
  title: string;
  accent: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

interface HeroCarouselProps {
  items: HeroSlide[];
  ariaLabel: string;
  nextLabel: string;
}

function SlideArt({ art }: { art: HeroSlide["art"] }) {
  if (art === "nor") {
    return (
      <img
        src="/nor/svg/pose_graba.svg"
        alt=""
        width={420}
        height={430}
        className="h-full w-auto"
      />
    );
  }

  if (art === "orbit") {
    return (
      <div className="relative grid aspect-[8/5] h-full max-w-full place-items-center">
        <img
          src={orbit.src}
          alt=""
          className="absolute inset-0 h-full w-full"
        />
        <span className="brand-compass w-[34%] text-white" aria-hidden="true" />
        <img
          src={starChrome.src}
          alt=""
          className="brand-star absolute top-[2%] left-[10%] w-[14%]"
        />
        <img
          src={starSignal.src}
          alt=""
          className="absolute right-[12%] bottom-[2%] w-[11%]"
        />
      </div>
    );
  }

  return (
    <img
      src={starChrome.src}
      alt=""
      width={400}
      height={400}
      className="brand-star star-arrive h-full w-auto"
    />
  );
}

export default function HeroCarousel({
  items,
  ariaLabel,
  nextLabel,
}: HeroCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isInk = items[activeIndex]?.theme === "ink";

  return (
    <section
      className="relative h-[calc(100svh-4.5rem)] max-h-[60rem] min-h-[38rem] w-full"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
    >
      <Swiper
        className="h-full w-full"
        modules={[A11y, Autoplay, Pagination]}
        slidesPerView={1}
        rewind
        speed={800}
        autoplay={{
          delay: 7000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true, el: ".hero-dots" }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            swiper.autoplay.stop();
          }
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        // El teclado detiene la rotación: nadie pierde el foco a media lectura.
        onFocusCapture={() => swiperRef.current?.autoplay.stop()}
      >
        {items.map((item, index) => {
          const Heading = index === 0 ? "h1" : "h2";

          return (
            <SwiperSlide key={item.title} className="h-full!">
              <article
                inert={activeIndex !== index}
                className={`h-full ${
                  item.theme === "ink"
                    ? "on-ink glow-cover"
                    : "on-light dot-grid bg-canvas"
                }`}
              >
                <div className="section-shell flex h-full flex-col pt-8 pb-24 md:pt-12">
                  <p className="tag text-ink">{item.label}</p>

                  <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-6 pt-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-rows-1 lg:items-center lg:gap-12 lg:pt-0">
                    <div>
                      <Heading className="max-w-[15ch] text-[clamp(2.4rem,min(6vw,18svh_-_4.6rem),5.5rem)]">
                        {item.title}{" "}
                        <span className="text-strategic">{item.accent}</span>.
                      </Heading>
                      <p className="lead mt-5 max-w-[46ch] text-ink/85">
                        {item.description}
                      </p>
                      <Button size="lg" href={item.ctaHref} className="mt-7">
                        {item.ctaLabel}
                      </Button>
                    </div>

                    <div
                      className="flex min-h-0 items-center justify-end max-lg:[@media(max-height:700px)]:hidden lg:h-[62%] lg:justify-center"
                      aria-hidden="true"
                    >
                      <SlideArt art={item.art} />
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-7 z-10 ${
          isInk ? "on-ink" : "on-light"
        }`}
      >
        <div className="section-shell flex items-center justify-between">
          <div className="hero-dots swiper-dots pointer-events-auto flex w-auto! items-center gap-2" />
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            className="tag pointer-events-auto flex min-h-11 cursor-pointer items-center gap-2 text-strategic"
          >
            {nextLabel}
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
