import { industryItems } from "@/lib/constants";
import { 
  Truck, 
  Building, 
  Car, 
  Bus, 
  Tractor, 
  Ambulance 
} from "lucide-react";
import { useInViewAnimation } from "@/lib/animations";

const IndustriesSection = () => {
  useInViewAnimation('.industry-card');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'truck':
        return <Truck className="h-16 w-16" />;
      case 'building':
        return <Building className="h-16 w-16" />;
      case 'taxi':
        return <Car className="h-16 w-16" />;
      case 'bus':
        return <Bus className="h-16 w-16" />;
      case 'tractor':
        return <Tractor className="h-16 w-16" />;
      case 'ambulance':
        return <Ambulance className="h-16 w-16" />;
      default:
        return <Car className="h-16 w-16" />;
    }
  };

  return (
    <section id="industries" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 industry-card opacity-0">Industries We Serve</h2>
          <p className="text-lg text-gray-600 industry-card opacity-0">
            Tailored solutions for diverse fleet management needs across multiple sectors
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industryItems.map((industry, index) => (
            <div
              key={index}
              className="industry-card opacity-0 bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow"
            >
              <div 
                className="h-48 relative overflow-hidden"
              >
                {/* Background image */}
                <img 
                  src={industry.image} 
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay with icon */}
                <div className="absolute inset-0 bg-primary bg-opacity-50 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-white group-hover:scale-110 transition-transform duration-300">
                    {getIcon(industry.icon)}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{industry.title}</h3>
                <p className="text-gray-600">{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
