import { industryItems } from "@/lib/constants";
import { 
  Truck, 
  Building, 
  GraduationCap, 
  Heart, 
  Shield, 
  Plane,
  Factory,
  Hammer
} from "lucide-react";
import { useInViewAnimation } from "@/lib/animations";

const IndustriesSection = () => {
  useInViewAnimation('.industry-card');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'truck':
        return <Truck className="h-12 w-12" />;
      case 'building':
        return <Building className="h-12 w-12" />;
      case 'school':
        return <GraduationCap className="h-12 w-12" />;
      case 'hospital':
        return <Heart className="h-12 w-12" />;
      case 'shield':
        return <Shield className="h-12 w-12" />;
      case 'plane':
        return <Plane className="h-12 w-12" />;
      case 'factory':
        return <Factory className="h-12 w-12" />;
      case 'hammer':
        return <Hammer className="h-12 w-12" />;
      default:
        return <Truck className="h-12 w-12" />;
    }
  };

  return (
    <section id="industries" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 industry-card opacity-0 text-blue-900">Industries We Serve</h2>
          <p className="text-lg text-blue-700 industry-card opacity-0">
            Tailored solutions for diverse fleet management needs across multiple sectors
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {industryItems.map((industry, index) => (
            <div
              key={index}
              className="industry-card opacity-0 bg-white rounded-xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100"
            >
              <div className="p-6 flex flex-col items-center text-center h-full">
                <div className="bg-blue-50 rounded-full p-4 mb-4 text-blue-600">
                  {getIcon(industry.icon)}
                </div>
                <h3 className="text-xl font-bold mb-3 text-blue-900">{industry.title}</h3>
                <p className="text-blue-700 text-sm flex-grow">{industry.description}</p>
                <div className="mt-4 w-full">
                  <button className="w-full py-2 px-4 bg-white text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors font-medium">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
