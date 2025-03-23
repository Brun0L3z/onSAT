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
  
  // Check if we can scroll in either direction
  const checkScrollability = () => {
    if (!containerRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10); // 10px buffer for rounding errors
  };
  
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      checkScrollability();
      container.addEventListener('scroll', checkScrollability);
      window.addEventListener('resize', checkScrollability);
      
      return () => {
        container.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkScrollability);
      };
    }
  }, []);
  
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
            onClick={scrollLeft} 
            disabled={!canScrollLeft}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-lg text-blue-600 transition-all duration-300 hover:bg-blue-50 ${
              !canScrollLeft ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button 
            onClick={scrollRight} 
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
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card opacity-0 bg-white rounded-xl shadow-lg p-8 relative flex-shrink-0 w-80 mx-3 scroll-snap-align-start"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className="text-primary text-4xl absolute -top-5 -left-2">"</div>
                <p className="text-gray-600 mb-6 pt-4">{testimonial.quote}</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full mr-4 overflow-hidden">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.position}</p>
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
