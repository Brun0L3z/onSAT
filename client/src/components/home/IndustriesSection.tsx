import { industryItems } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { Link } from "wouter";

const IndustriesSection = () => {
  useInViewAnimation('.industry-card');

  // Function to get the URL slug for each industry
  const getIndustrySlug = (title: string): string => {
    return title.toLowerCase();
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industryItems.map((industry, index) => (
            <div
              key={index}
              className="industry-card opacity-0 bg-white rounded-xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Image at the top */}
              <div className="w-full h-40 overflow-hidden">
                <img 
                  src={industry.image} 
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Content */}
              <div className="p-6 flex flex-col items-center text-center">
                <h3 className="text-xl font-bold mb-3 text-blue-900">{industry.title}</h3>
                <p className="text-blue-700 text-sm flex-grow">{industry.description}</p>
                <div className="mt-4 w-full">
                  <Link href={`/industries/${getIndustrySlug(industry.title)}`}>
                    <button className="w-full py-2 px-4 bg-white text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors font-medium">
                      Learn More
                    </button>
                  </Link>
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
