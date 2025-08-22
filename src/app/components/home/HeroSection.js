"use client";

import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from 'next/link';
export default function HeroSection() {
  const slides = [
    { id: 1, image: "https://images.unsplash.com/photo-1508780709619-79562169bc64", title: "Empowering Education" },
    { id: 2, image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d", title: "Helping Hands for All" },
    { id: 3, image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1", title: "Building a Better Future" }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    fade: true
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Slider {...settings} className="h-screen">
        {slides.map((slide) => (
          <div key={slide.id} className="relative w-full h-screen">
            <Image src={slide.image} alt={slide.title} fill style={{ objectFit: "cover" }} priority />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h2 className="text-white text-4xl md:text-6xl font-bold text-center px-4">{slide.title}</h2>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
