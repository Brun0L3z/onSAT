import { solutionFeatures } from "@/lib/constants";
import { GlassButton } from "@/components/ui/glass-button";
import { 
  MapPin, 
  Gauge, 
  Bell 
} from "lucide-react";
import { useInViewAnimation } from "@/lib/animations";

const SolutionsSection = () => {
  useInViewAnimation('.solution-item');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'map-pin':
        return <MapPin className="h-5 w-5" />;
      case 'gauge':
        return <Gauge className="h-5 w-5" />;
      case 'bell':
        return <Bell className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 solution-item opacity-0">
              Interactive Fleet Management Platform
            </h2>
            <p className="text-lg text-gray-600 mb-8 solution-item opacity-0">
              Our comprehensive dashboard provides real-time insights into your entire fleet operation, 
              empowering you to make data-driven decisions instantly.
            </p>

            <div className="space-y-6">
              {solutionFeatures.map((feature, index) => (
                <div key={index} className="flex items-start solution-item opacity-0">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-full mr-4">
                    {getIcon(feature.icon)}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 solution-item opacity-0">
              <a href="#contact">
                <GlassButton variant="default" size="lg">
                  Request Demo
                </GlassButton>
              </a>
            </div>
          </div>

          <div className="w-full lg:w-1/2 mt-8 lg:mt-0 solution-item opacity-0">
            <div className="bg-gray-100 rounded-xl shadow-xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
                alt="Fleet Management Dashboard"
                className="w-full h-auto rounded-t-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
