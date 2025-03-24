import { useEffect } from "react";
import { industryItems } from "@/lib/constants";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GlassButton } from "@/components/ui/glass-button";
import { FeatureDetailsDialog } from "@/components/ui/feature-details-dialog";

export default function IndustriesPage() {
  // Change navbar background on this page
  useEffect(() => {
    document.body.classList.add('industries-page');
    return () => {
      document.body.classList.remove('industries-page');
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary text-white py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold mb-8">Specialized Solutions for Every Industry</h1>
          <p className="text-xl max-w-3xl mb-10">
            onSAT provides tailored fleet management and telematics solutions designed to meet the 
            unique challenges and requirements of diverse industries.
          </p>
          <GlassButton size="lg">Explore Industry Solutions</GlassButton>
        </div>
      </div>

      {/* Industries Grid Section */}
      <div className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover how our innovative fleet management technology is optimized for the specific needs 
              of various sectors, delivering measurable improvements in efficiency, security, and cost management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industryItems.map((industry, index) => (
              <Card key={index} className="overflow-hidden h-full flex flex-col">
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={industry.image} 
                    alt={industry.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                    <h3 className="text-white text-xl font-bold">{industry.title}</h3>
                  </div>
                </div>
                <CardContent className="flex-grow py-6">
                  <div className="flex items-start mb-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d={getIconPath(industry.icon)} />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-600">{industry.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <svg className="h-4 w-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Tailored tracking solutions
                    </li>
                    <li className="flex items-center">
                      <svg className="h-4 w-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Specialized reporting
                    </li>
                    <li className="flex items-center">
                      <svg className="h-4 w-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Industry compliance tools
                    </li>
                  </ul>
                </CardContent>
                <CardFooter className="pt-0">
                  <FeatureDetailsDialog 
                    feature={{
                      title: industry.title,
                      description: industry.description,
                      fullDescription: industry.fullDescription,
                      benefits: industry.benefits,
                      useCases: industry.useCases,
                      image: industry.image,
                      icon: getIconPath(industry.icon)
                    }}
                    trigger={<Button variant="outline" className="w-full">Learn More</Button>}
                  />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Case Studies Section */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See how organizations across different industries have transformed their operations with onSAT solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={getIconPath('truck')} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">PanAfrican Logistics</h3>
                    <p className="text-gray-600">Logistics & Transportation</p>
                  </div>
                </div>
                <h4 className="text-lg font-semibold mb-3">Challenges:</h4>
                <p className="text-gray-600 mb-4">
                  Tracking shipments across remote areas of Africa with limited cellular coverage, reducing fuel costs,
                  and improving delivery time predictability.
                </p>
                <h4 className="text-lg font-semibold mb-3">onSAT Solution:</h4>
                <p className="text-gray-600 mb-4">
                  Implemented comprehensive satellite tracking system with AI-powered route optimization across their fleet of 150+ vehicles.
                </p>
                <h4 className="text-lg font-semibold mb-3">Results:</h4>
                <ul className="space-y-2 text-gray-600 mb-6">
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-primary mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>35% improvement in delivery time accuracy</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-primary mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>28% reduction in fuel consumption</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-primary mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Complete visibility in areas with no cellular coverage</span>
                  </li>
                </ul>
                <Button variant="outline">Read Full Case Study</Button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={getIconPath('hammer')} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">CamMining Corp</h3>
                    <p className="text-gray-600">Mining & Resources</p>
                  </div>
                </div>
                <h4 className="text-lg font-semibold mb-3">Challenges:</h4>
                <p className="text-gray-600 mb-4">
                  Managing expensive equipment in harsh mining conditions, preventing theft, and optimizing
                  equipment utilization across multiple sites.
                </p>
                <h4 className="text-lg font-semibold mb-3">onSAT Solution:</h4>
                <p className="text-gray-600 mb-4">
                  Deployed ruggedized tracking devices with advanced security features and equipment
                  health monitoring across their entire mining fleet.
                </p>
                <h4 className="text-lg font-semibold mb-3">Results:</h4>
                <ul className="space-y-2 text-gray-600 mb-6">
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-primary mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Equipment efficiency improved by 35%</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-primary mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Theft incidents reduced to zero</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-primary mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>20% reduction in maintenance costs</span>
                  </li>
                </ul>
                <Button variant="outline">Read Full Case Study</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="py-20 px-4 bg-primary text-white">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-6">Find the Perfect Solution for Your Industry</h2>
          <p className="text-xl max-w-3xl mx-auto mb-10">
            Our team of industry experts can help you identify the ideal fleet management solution for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlassButton size="lg">Request a Consultation</GlassButton>
            <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
              View All Industries
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get SVG paths for icons
function getIconPath(icon: string) {
  switch (icon) {
    case 'truck':
      return "M12 16v-1h-3m0 0L8 8m1 7H5.23a2 2 0 0 1-1.98-1.71L2.4 6c-.09-.44.12-.89.5-1.18C3.37 4.33 4.15 4 5 4h11.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5H13m-2 0v-2m-3 0h3m-3 0H5m12 1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-9 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z";
    case 'school':
      return "M10 15.5V12m4 3.5V12M11 12H9m6 0h-2m3-4.5H8l-2 3 2 3h8l2-3-2-3Zm-5-4v4M22 2 2 22";
    case 'hospital':
      return "M8 10h8m-4-4v8M3 12h18M7 4h10c.55 0 1.05.22 1.41.59.36.36.59.85.59 1.41v12c0 .55-.22 1.05-.59 1.41-.36.36-.85.59-1.41.59H7c-.55 0-1.05-.22-1.41-.59C5.22 19.05 5 18.55 5 18V6c0-.55.22-1.05.59-1.41C5.95 4.22 6.45 4 7 4Z";
    case 'shield':
      return "M20 13V7.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 7.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.85M8 11V7m8 4V7m-5 9h2";
    case 'plane':
      return "M12 19 7 14l-2 2M22 12l-5-5-2 2m0 0-3-3-2 2 3 3 2-2m0 0 3 3 2-2-3-3-2 2Zm-2 2-3-3-2 2 3 3 2-2Zm-2 2-3-3-1 1 1 5 3-3Zm-2-6 3 3 2-2-3-3-2 2Z";
    case 'factory':
      return "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16ZM15 13v7M7 13v7";
    case 'building':
      return "M2 11v10a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-1M16 3H8a1 1 0 0 0-1 1v14h10V4a1 1 0 0 0-1-1ZM10 22V18a2 2 0 1 1 4 0v4M11 14h2M11 10h2M11 6h2M4 22V9l7-7 9 9";
    case 'hammer':
      return "M10.5 7.5 9 9M15 12l-3-3m-3 3-3-3 7.5-7.5c.7-.7 1.556-1 2.414-1 1.142 0 2.305.478 3.207 1.379l.379.379c1.7 1.7 1.7 4.472 0 6.171L15 12Zm-9 9 9-9m-8 8 2 2c1.13 1.13 3.2 1 4.2 0l2.47-2.47c1.1-1.1.9-3.17-.24-4.42a3.15 3.15 0 0 0-4.24-.1l-3.48 3.47a3.15 3.15 0 0 0-.13 4.33l-.6-.67.02-.04Z";
    default:
      return "M12 12h.01";
  }
}