import { useRef, useState, useEffect } from "react";
import { testimonials } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { motion, useAnimation, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

// Extended testimonials with additional data for enhanced display
const enhancedTestimonials = testimonials.map((testimonial, index) => ({
  ...testimonial,
  id: index + 1,
  image: `https://randomuser.me/api/portraits/${index % 2 === 0 ? 'women' : 'men'}/${(index + 10) % 30 + 1}.jpg`,
  rating: 5,
  companyLogo: `https://placehold.co/120x40/${index % 2 === 0 ? '0046be' : '003893'}/FFFFFF?text=Company+${index + 1}`,
  bgImage: `https://images.unsplash.com/photo-${1550000000000 + index * 1000000}?q=80&w=300&auto=format&fit=crop&crop=entropy`,
}));

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1: left, 1: right, 0: initial
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  useInViewAnimation('.testimonial-title');
  
  // Parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      
      mouseX.set(x / width - 0.5); // Normalize to -0.5 to 0.5
      mouseY.set(y / height - 0.5); // Normalize to -0.5 to 0.5
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
    }
    
    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [mouseX, mouseY]);
  
  // Auto rotate carousel
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAnimating) {
        handleNext();
      }
    }, 8000);
    
    return () => clearInterval(timer);
  }, [activeIndex, isAnimating]);
  
  // Navigation functions
  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % enhancedTestimonials.length);
    setTimeout(() => setIsAnimating(false), 700);
  };
  
  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + enhancedTestimonials.length) % enhancedTestimonials.length);
    setTimeout(() => setIsAnimating(false), 700);
  };
  
  // Active testimonial
  const testimonial = enhancedTestimonials[activeIndex];
  
  // Parallax transforms for different elements
  const quoteX = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
  const quoteY = useTransform(mouseY, [-0.5, 0.5], [-15, 15]);
  const bgX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const bgY = useTransform(mouseY, [-0.5, 0.5], [20, -20]);
  const contentX = useTransform(mouseX, [-0.5, 0.5], [5, -5]);
  const contentY = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const avatarX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const avatarY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);
  
  // Variants for entrance/exit animations
  const cardVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1], // Custom ease curve (cubic-bezier)
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };
  
  // Card decoration elements with parallax
  const CardDecorations = () => (
    <>
      <motion.div 
        className="absolute top-0 left-0 w-32 h-32 rounded-full bg-blue-100 opacity-50 -z-10"
        style={{ x: bgX, y: bgY, scale: 1.5 }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-blue-200 opacity-40 -z-10"
        style={{ x: bgX, y: bgY, scale: 1.2 }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-50 rounded-full opacity-30 -z-10"
        style={{ x: bgX, y: bgY, scale: 1.3 }}
      />
    </>
  );
  
  // Star Rating Component
  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex gap-1 mb-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star 
          key={i} 
          size={16} 
          className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
        />
      ))}
    </div>
  );

  return (
    <section 
      className="py-24 bg-gradient-to-b from-blue-50 to-white overflow-hidden relative"
      id="testimonials"
      ref={containerRef}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute w-64 h-64 rounded-full bg-blue-200 opacity-20 blur-xl"
          initial={{ x: -100, y: -100 }}
          style={{ x: bgX, y: bgY }}
        />
        <motion.div 
          className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-blue-300 opacity-20 blur-xl"
          initial={{ x: 100, y: 100 }}
          style={{ x: bgX, y: bgY }}
        />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4 text-blue-900 testimonial-title opacity-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p 
            className="text-lg text-blue-700 testimonial-title opacity-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Discover how onSAT has transformed fleet management for businesses across the globe
          </motion.p>
        </div>
        
        {/* Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto px-4 h-[450px] md:h-[380px]">
          {/* Carousel Card with Parallax */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="relative w-full h-full p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                {/* Decorative elements */}
                <CardDecorations />
                
                {/* Client Photo & Info */}
                <div className="md:w-1/3 flex flex-col items-center md:items-start z-10">
                  <motion.div 
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-4 border-2 border-blue-200 shadow-lg"
                    style={{ x: avatarX, y: avatarY }}
                  >
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  <StarRating rating={testimonial.rating} />
                  
                  <h4 className="font-bold text-blue-900 text-lg md:text-xl">{testimonial.name}</h4>
                  <p className="text-blue-600 text-sm mb-4">{testimonial.position}</p>
                  
                  <motion.img 
                    src={testimonial.companyLogo} 
                    alt="Company logo" 
                    className="h-8 mt-2 mb-4 md:mb-0"
                    style={{ x: contentX, y: contentY }}
                  />
                </div>
                
                {/* Testimonial Quote */}
                <div className="md:w-2/3 z-10">
                  <motion.div 
                    className="text-blue-500 mb-4"
                    style={{ x: quoteX, y: quoteY }}
                  >
                    <Quote size={40} className="opacity-80" />
                  </motion.div>
                  
                  <motion.p 
                    className="text-blue-800 text-base md:text-lg leading-relaxed italic"
                    style={{ x: contentX, y: contentY }}
                  >
                    {testimonial.quote}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Navigation Controls */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-3 md:gap-6">
            <motion.button
              onClick={handlePrev}
              className="bg-white rounded-full w-10 h-10 shadow-md flex items-center justify-center text-blue-700 hover:bg-blue-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              disabled={isAnimating}
            >
              <ChevronLeft size={20} />
            </motion.button>
            
            {/* Pagination Indicators */}
            <div className="flex gap-2">
              {enhancedTestimonials.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => {
                    if (isAnimating || idx === activeIndex) return;
                    setIsAnimating(true);
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                    setTimeout(() => setIsAnimating(false), 700);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeIndex 
                      ? "bg-blue-600 w-8" 
                      : "bg-blue-200 w-2.5 hover:bg-blue-300"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={isAnimating}
                />
              ))}
            </div>
            
            <motion.button
              onClick={handleNext}
              className="bg-white rounded-full w-10 h-10 shadow-md flex items-center justify-center text-blue-700 hover:bg-blue-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              disabled={isAnimating}
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
