import { useState, useEffect, useRef } from "react";
import { useInViewAnimation } from "@/lib/animations";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FeatureDetailsDialog, FeatureDetails } from "@/components/ui/feature-details-dialog";

interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  fullDescription?: string;
  benefits?: string[];
  useCases?: { industry: string; description: string }[];
}

const TopFeaturesSection = () => {
  useInViewAnimation('.feature-item');
  
  const [activeFeature, setActiveFeature] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const features: Feature[] = [
    {
      id: 1,
      title: "Global Satellite Coverage",
      description: "Track your assets anywhere in the world with our extensive satellite network coverage, ensuring connectivity even in the most remote and challenging environments where traditional cellular networks fail.",
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"></path>
          <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"></path>
          <circle cx="12" cy="12" r="2"></circle>
          <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"></path>
          <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"></path>
        </svg>
      ),
      fullDescription: "Our advanced global satellite coverage ensures continuous connectivity for your fleet across all terrains and geographies. Using a network of low-earth orbit satellites, our solution provides reliable, real-time tracking in areas where traditional cellular networks have no coverage or are unreliable, including oceans, deserts, mountains, and polar regions.",
      benefits: [
        "Continuous tracking in the most remote locations worldwide",
        "Seamless connectivity across international borders without roaming issues",
        "Enhanced security with uninterrupted monitoring of high-value assets",
        "Consistent data transmission even in extreme weather conditions",
        "Reduced dependency on local infrastructure vulnerabilities"
      ],
      useCases: [
        {
          industry: "Maritime Shipping",
          description: "Track vessels across oceans with real-time position data, weather alerts, and route optimization that works beyond coastal cellular networks."
        },
        {
          industry: "Remote Mining",
          description: "Monitor expensive equipment and vehicles at mine sites in remote mountainous or desert locations with reliable, always-on connectivity."
        },
        {
          industry: "International Logistics",
          description: "Maintain seamless tracking of cargo and vehicles as they cross multiple international borders without experiencing connectivity gaps."
        }
      ]
    },
    {
      id: 2,
      title: "Off-Grid Tracking",
      description: "Never lose sight of your assets with our advanced off-grid tracking capabilities. Our system maintains continuous monitoring in areas without cellular coverage, including oceans, deserts, and remote locations.",
      image: "https://freerangestock.com/sample/127724/suv-cars-in-desert-.jpg",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M18 8h1a4 4 0 1 1 0 8h-1"></path>
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
          <line x1="6" y1="1" x2="6" y2="4"></line>
          <line x1="10" y1="1" x2="10" y2="4"></line>
          <line x1="14" y1="1" x2="14" y2="4"></line>
        </svg>
      )
    },
    {
      id: 3,
      title: "Remote Immobilization",
      description: "Take control of your fleet's security with our remote immobilization technology. Instantly disable vehicles in case of theft, unauthorized use, or security breaches with secure, encrypted commands from anywhere.",
      image: "https://uffizio.com/wp-content/uploads/2023/06/engine.jpg",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      )
    },
    {
      id: 4,
      title: "AI-Powered Analytics",
      description: "Harness the power of artificial intelligence to transform raw telematics data into actionable insights. Our advanced algorithms analyze patterns, predict maintenance needs, and identify optimization opportunities across your entire fleet.",
      image: "https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?q=80&w=2061&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
          <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
        </svg>
      ),
      fullDescription: "Our AI-powered analytics platform transforms the vast amounts of raw data generated by your fleet into actionable business intelligence. Using advanced machine learning algorithms and predictive modeling, we analyze driving patterns, vehicle performance metrics, fuel consumption, and operational parameters to deliver insights that would be impossible to identify through manual analysis.",
      benefits: [
        "Reduce operational costs through data-driven decision making",
        "Improve fleet efficiency with AI-optimized routing and dispatching",
        "Enhance driver safety through personalized coaching based on behavioral analysis",
        "Minimize vehicle downtime with predictive maintenance alerts",
        "Optimize fuel consumption by identifying inefficient driving patterns"
      ],
      useCases: [
        {
          industry: "Delivery Services",
          description: "Optimize routes and delivery schedules in real-time based on traffic conditions, weather, vehicle load, and time windows, resulting in more deliveries per day and reduced fuel costs."
        },
        {
          industry: "Passenger Transport",
          description: "Analyze passenger patterns and vehicle utilization to optimize fleet deployment, reducing empty miles and maximizing revenue-generating trips."
        },
        {
          industry: "Construction",
          description: "Monitor equipment utilization and job site efficiency to identify underutilized assets and streamline operations for maximum productivity."
        }
      ]
    },
    {
      id: 5,
      title: "Real-Time Alerts",
      description: "Stay informed with instant notifications about critical events affecting your fleet. From security breaches to maintenance warnings, our system delivers timely alerts to designated personnel via SMS, email, or our mobile app.",
      image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=1974&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
      )
    },
    {
      id: 6,
      title: "Predictive Maintenance",
      description: "Eliminate unexpected downtime with our predictive maintenance technology. Our system analyzes vehicle data to anticipate potential failures before they occur, allowing for scheduled repairs and maximizing fleet availability.",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=2070&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      )
    },
    {
      id: 7,
      title: "Route Optimization",
      description: "Maximize efficiency and reduce costs with intelligent route planning. Our advanced algorithms consider traffic patterns, fuel consumption, delivery schedules, and driver assignments to create the most efficient routes possible.",
      image: "https://images.unsplash.com/photo-1604357209793-fca5dca89f97?q=80&w=1964&auto=format&fit=crop",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      )
    },
    {
      id: 8,
      title: "Accident Prediction",
      description: "Enhance fleet safety with our accident prediction system. By analyzing driving patterns, road conditions, and environmental factors, our AI can identify high-risk situations and alert drivers before incidents occur.",
      image: "https://www.anchorlegalgroup.com/wp-content/uploads/2021/07/Car-Accident-1.jpg",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      )
    },
    {
      id: 9,
      title: "Accident Reconstruction",
      description: "Gain comprehensive insights in post-accident scenarios with our detailed reconstruction capabilities. Using telematics data, our system creates precise timelines and visualizations of events to support insurance claims and investigations.",
      image: "https://www.ziprecruiter.com/svc/fotomat/public-ziprecruiter/cms/1020547796AccidentReconstruction.jpg",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <polyline points="23 4 23 10 17 10"></polyline>
          <polyline points="1 20 1 14 7 14"></polyline>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
        </svg>
      )
    },
    {
      id: 10,
      title: "Driver Behavior Analysis",
      description: "Promote safer driving and reduce operational costs with comprehensive driver behavior monitoring. Track acceleration, braking, cornering, and speed patterns to identify training opportunities and improve overall fleet performance.",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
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
                    <FeatureDetailsDialog 
                      feature={{
                        title: feature.title,
                        description: feature.description,
                        fullDescription: feature.fullDescription,
                        benefits: feature.benefits,
                        useCases: feature.useCases,
                        image: feature.image
                      }}
                      trigger={
                        <button className="px-6 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-md">
                          Learn More
                        </button>
                      }
                    />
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