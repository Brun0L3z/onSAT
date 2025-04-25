import { serviceItems } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { 
  Satellite, 
  Brain, 
  ShieldCheck, 
  LineChart, 
  Smartphone, 
  Cog, 
  ArrowRight
} from "lucide-react";
import { FeatureDetailsDialog } from "@/components/ui/feature-details-dialog";

const ServiceSection = () => {
  useInViewAnimation('.service-card');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'satellite':
        return <Satellite className="h-12 w-12" />;
      case 'brain':
        return <Brain className="h-12 w-12" />;
      case 'shield':
        return <ShieldCheck className="h-12 w-12" />;
      case 'line-chart':
        return <LineChart className="h-12 w-12" />;
      case 'smartphone':
        return <Smartphone className="h-12 w-12" />;
      case 'cog':
        return <Cog className="h-12 w-12" />;
      default:
        return <Cog className="h-12 w-12" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 service-card opacity-0">Advanced Services</h2>
          <p className="text-lg text-gray-600 service-card opacity-0">
            Cutting-edge technology for comprehensive fleet management and security solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceItems.map((service, index) => (
            <div
              key={index}
              className="service-card opacity-0 bg-white rounded-xl shadow-lg p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary opacity-5 rounded-bl-full"></div>
              <div className="text-primary mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:text-secondary">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <FeatureDetailsDialog 
                feature={{
                  title: service.title,
                  description: service.description,
                  fullDescription: service.fullDescription,
                  benefits: service.benefits,
                  useCases: service.useCases,
                  image: service.image
                }}
                trigger={
                  <button className="text-primary font-medium hover:underline inline-flex items-center bg-transparent p-0 border-0">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
