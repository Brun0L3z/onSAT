import { useState, useEffect, useRef } from "react";
import { useInViewAnimation } from "@/lib/animations";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const TopFeaturesSection = () => {
  useInViewAnimation('.feature-item');
  
  const [activeFeature, setActiveFeature] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const features: Feature[] = [
    {
      id: 1,
      title: "Satellite-Based Tracking Technology",
      description: "Our cutting-edge satellite technology enables global fleet tracking with pinpoint accuracy, even in the most remote areas without cellular coverage. Maintain visibility of your assets anywhere in the world with secure and reliable connections.",
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"></path>
          <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"></path>
          <circle cx="12" cy="12" r="2"></circle>
          <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"></path>
          <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"></path>
        </svg>
      )
    },
    {
      id: 2,
      title: "AI-Powered Predictive Analytics",
      description: "Leverage advanced artificial intelligence to predict maintenance needs, optimize routes, and identify potential issues before they occur. Our AI system learns from your fleet's patterns to provide increasingly accurate insights over time.",
      image: "https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?q=80&w=2061&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: "Advanced Anti-Theft Security",
      description: "Protect your vehicles with multiple layers of security including remote immobilization, geofencing alerts, and instant theft notifications. Our recovery assistance has helped recover millions in stolen assets worldwide.",
      image: "https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?q=80&w=1930&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      )
    },
    {
      id: 4,
      title: "Real-Time Driver Behavior Monitoring",
      description: "Enhance safety and reduce costs with comprehensive driver behavior analysis. Monitor acceleration, braking, cornering, and speed patterns to identify training opportunities and reduce wear and tear on your fleet.",
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M16.2 7.8l-2 6.3-6.4 2.1 2-6.3z"></path>
        </svg>
      )
    }
  ];

  const nextFeature = () => {
    setActiveFeature((prev) => (prev === features.length - 1 ? 0 : prev + 1));
  };

  const prevFeature = () => {
    setActiveFeature((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const startAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      nextFeature();
    }, 5000);
  };

  useEffect(() => {
    if (autoplay) {
      startAutoplay();
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoplay, activeFeature]);

  const handleNavigation = (index: number) => {
    setActiveFeature(index);
    setAutoplay(false);
    // Restart autoplay after 10 seconds of inactivity
    setTimeout(() => setAutoplay(true), 10000);
  };

  return (
    <section id="top-features" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 feature-item opacity-0 text-blue-900">
            Top Features
          </h2>
          <p className="text-lg text-blue-700 feature-item opacity-0">
            Our industry-leading telematics platform provides unparalleled capabilities for fleet management
          </p>
        </div>

        <div className="relative feature-item opacity-0">
          <div className="absolute top-1/2 -translate-y-1/2 left-0 z-10">
            <button 
              onClick={() => {
                prevFeature();
                setAutoplay(false);
                setTimeout(() => setAutoplay(true), 10000);
              }} 
              className="bg-white/80 backdrop-blur-sm text-blue-900 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Previous feature"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 right-0 z-10">
            <button 
              onClick={() => {
                nextFeature();
                setAutoplay(false);
                setTimeout(() => setAutoplay(true), 10000);
              }} 
              className="bg-white/80 backdrop-blur-sm text-blue-900 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Next feature"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="relative overflow-hidden rounded-2xl shadow-xl">
            {features.map((feature, index) => (
              <div 
                key={feature.id}
                className={`
                  transition-opacity duration-500 
                  ${activeFeature === index ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}
                `}
              >
                <div className="flex flex-col lg:flex-row items-center">
                  <div className="w-full lg:w-1/2 p-8 lg:p-12 bg-gradient-to-r from-blue-50 to-white">
                    <div className="text-blue-600 mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-blue-900">
                      {feature.title}
                    </h3>
                    <p className="text-blue-700 mb-6">
                      {feature.description}
                    </p>
                    <button className="px-6 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-md">
                      Learn More
                    </button>
                  </div>
                  <div className="w-full lg:w-1/2 h-[300px] lg:h-[400px]">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-6 space-x-2">
            {features.map((feature, index) => (
              <button
                key={feature.id}
                onClick={() => handleNavigation(index)}
                className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${activeFeature === index 
                    ? 'bg-blue-600 w-6' 
                    : 'bg-blue-200 hover:bg-blue-300'}
                `}
                aria-label={`Go to feature ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopFeaturesSection;