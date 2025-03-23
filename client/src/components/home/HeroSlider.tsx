import { useState, useEffect, useCallback } from "react";
import { heroSlides } from "@/lib/constants";
import { GlassButton } from "@/components/ui/glass-button";
import { motion, AnimatePresence } from "framer-motion";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section id="home" className="relative h-[700px] md:h-[800px] w-full overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 h-full w-full hero-slider ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            zIndex: index === currentSlide ? 1 : 0,
            transition: "opacity 1s ease-in-out",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#004494]/70 to-primary/50"></div>
        </div>
      ))}

      <div className="container mx-auto px-4 md:px-6 h-full flex items-center relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl text-white pt-10 md:pt-0" 
          >
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl mb-8">
              {heroSlides[currentSlide].description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#solutions">
                <GlassButton variant="default" size="lg">
                  Explore Solutions
                </GlassButton>
              </a>
              <a href="#contact">
                <GlassButton variant="outline" size="lg">
                  Contact Us
                </GlassButton>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Navigation */}
      <div className="absolute bottom-36 md:bottom-28 left-0 right-0 flex justify-center space-x-3 z-10">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full focus:outline-none transition-all duration-300 ${
              index === currentSlide
                ? "bg-white bg-opacity-80"
                : "bg-white bg-opacity-30"
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
