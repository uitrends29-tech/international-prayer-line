
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "../../styles/components/HeroSlider.css";
import { heroSlides } from "../../data/home/heroSlides";

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % heroSlides.length);
  };

  const showPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  useEffect(() => {
    if (heroSlides.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  if (!heroSlides.length) return null;

  return (
    <section
      className="hero-slider"
      aria-label="International Prayer Line image gallery"
    >
      {/* SLIDER IMAGES */}
      <div className="hero-slides">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${
              index === activeIndex ? "hero-slide-active" : ""
            }`}
            aria-hidden={index !== activeIndex}
          >
            <img
              src={slide.image}
              alt=""
              className="hero-slide-image"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </div>
        ))}
      </div>

      {/* NAVIGATION ARROWS */}
      {heroSlides.length > 1 && (
        <>
          <button
            type="button"
            className="hero-arrow hero-arrow-left"
            onClick={showPrevious}
            aria-label="Previous image"
          >
            <ChevronLeft size={25} />
          </button>

          <button
            type="button"
            className="hero-arrow hero-arrow-right"
            onClick={showNext}
            aria-label="Next image"
          >
            <ChevronRight size={25} />
          </button>

          {/* SLIDE INDICATORS */}
          <div className="hero-indicators">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-dot ${
                  index === activeIndex ? "active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to image ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>

          {/* SLIDE COUNT */}
          <div className="hero-slide-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(heroSlides.length).padStart(2, "0")}
          </div>
        </>
      )}
    </section>
  );
}
