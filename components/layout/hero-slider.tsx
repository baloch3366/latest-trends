
"use client";

import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    badge: "Summer Collection",
    title: "Premium Fashion",
    subtitle: "Up to 50% OFF",
    description:
      "Discover premium fashion, sneakers and accessories designed for every season.",
    image: "/products/p15-1.jpg",
    button: "Shop Collection",
    link: "/products",
  },
  {
    id: 2,
    badge: "New Arrival",
    title: "Luxury Watches",
    subtitle: "Timeless Elegance",
    description:
      "Discover our exclusive collection of premium watches from top brands.",
    image: "/products/p31-1.jpg",
    button: "Explore Watches",
    link: "/products?category=watches",
  },
  {
    id: 3,
    badge: "Limited Edition",
    title: "Exclusive Sneakers",
    subtitle: "Latest Collection",
    description:
      "Premium comfort meets street fashion. Designed for everyday performance.",
    image: "/products/p42-1.jpg",
    button: "View Collection",
    link: "/products?category=sneakers",
  },
];

export default function HeroSlider() {
  return (
    <section className="w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        slidesPerView={1}
        loop
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="h-[420px] w-full overflow-hidden md:h-[500px] lg:h-[540px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={slide.id === 1}
                className="object-cover"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
                  <div className="max-w-xl">
                    <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md">
                      {slide.badge}
                    </span>

                    <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                      {slide.title}
                    </h1>

                    <p className="mt-3 text-xl font-semibold text-indigo-200 sm:text-2xl">
                      {slide.subtitle}
                    </p>

                    <p className="mt-5 max-w-lg text-base leading-7 text-gray-200 sm:text-lg">
                      {slide.description}
                    </p>

                    <Link
                      href={slide.link}
                      className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 transition hover:scale-105 hover:bg-gray-100"
                    >
                      {slide.button}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

