import { testimonials } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TestimonialsSection = () => {
  useInViewAnimation('.testimonial-card');
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Check if we can scroll in either direction
  const checkScrollability = () => {
    if (!containerRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10); // 10px buffer for rounding errors
  };

  // Function to handle auto-sliding
  const startAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    
    autoplayTimerRef.current = setInterval(() => {
      if (containerRef.current) {
        // If we can't scroll right anymore, go back to the beginning
        if (!canScrollRight) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRight();
        }
      }
    }, 7000); // 7 seconds interval
  };
  
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      checkScrollability();
      container.addEventListener('scroll', checkScrollability);
      window.addEventListener('resize', checkScrollability);
      
      // Start autoplay if enabled
      if (autoplay) {
        startAutoplay();
      }
      
      return () => {
        container.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkScrollability);
        if (autoplayTimerRef.current) {
          clearInterval(autoplayTimerRef.current);
        }
      };
    }
  }, [autoplay, canScrollRight]);
  
  // Reset autoplay when user interaction ends
  const pauseAutoplay = () => {
    setAutoplay(false);
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    
    // Resume autoplay after 10 seconds of inactivity
    setTimeout(() => {
      setAutoplay(true);
    }, 10000);
  };
  
  const scrollLeft = () => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
  };
  
  const scrollRight = () => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4 testimonial-card opacity-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 testimonial-card opacity-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hear from businesses that have transformed their fleet operations with onSAT
          </motion.p>
        </div>
        
        {/* Slider navigation buttons */}
        <div className="relative">
          <button 
            onClick={() => {
              scrollLeft();
              pauseAutoplay();
            }} 
            disabled={!canScrollLeft}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-lg text-blue-600 transition-all duration-300 hover:bg-blue-50 ${
              !canScrollLeft ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button 
            onClick={() => {
              scrollRight();
              pauseAutoplay();
            }} 
            disabled={!canScrollRight}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-lg text-blue-600 transition-all duration-300 hover:bg-blue-50 ${
              !canScrollRight ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            aria-label="Next testimonials"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          
          {/* Scrollable container */}
          <div 
            ref={containerRef}
            className="flex overflow-x-auto testimonials-slider pb-4 pt-2 hide-scrollbar"
            style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth' }}
            onMouseDown={pauseAutoplay}
            onTouchStart={pauseAutoplay}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card opacity-0 bg-white rounded-xl shadow-lg p-8 relative flex-shrink-0 w-80 mx-3 scroll-snap-align-start flex flex-col"
                style={{ scrollSnapAlign: 'start', height: '320px' }}
              >
                <div className="text-primary text-4xl absolute -top-5 -left-2">"</div>
                {/* Set a fixed height and add overflow-y-auto for quotes of varying length */}
                <div className="h-[180px] overflow-y-auto pr-1 mb-4">
                  <p className="text-gray-600 pt-4">{testimonial.quote}</p>
                </div>
                {/* Position testimonial author info at the bottom with flex-end */}
                <div className="flex items-center mt-auto">
                  <div className="w-12 h-12 rounded-full mr-4 overflow-hidden flex-shrink-0">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold truncate">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 truncate">{testimonial.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
