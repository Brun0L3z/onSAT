import { useEffect } from "react";
import { serviceItems } from "@/lib/constants";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GlassButton } from "@/components/ui/glass-button";
import { FeatureDetailsDialog } from "@/components/ui/feature-details-dialog";

export default function ServicesPage() {
  // Change navbar background on this page
  useEffect(() => {
    document.body.classList.add('services-page');
    return () => {
      document.body.classList.remove('services-page');
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary text-white py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold mb-8">Premium Fleet Management Services</h1>
          <p className="text-xl max-w-3xl mb-10">
            onSAT provides comprehensive fleet management and telematics solutions powered by 
            satellite technology and AI to optimize your operations worldwide.
          </p>
          <GlassButton size="lg">Schedule a Demo</GlassButton>
        </div>
      </div>

      {/* Main Services Section */}
      <div className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover how our premium fleet management solutions can transform your operations with 
              state-of-the-art technology, real-time insights, and comprehensive security features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceItems.map((service, index) => (
              <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d={getIconPath(service.icon)} />
                    </svg>
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <FeatureDetailsDialog 
                    feature={{
                      title: service.title,
                      description: service.description,
                      fullDescription: service.fullDescription,
                      benefits: service.benefits,
                      useCases: service.useCases,
                      image: service.image,
                      icon: getIconPath(service.icon)
                    }}
                    trigger={<Button variant="outline" className="w-full">Learn More</Button>}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Advanced Features Section */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Advanced Technology Features</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our solutions leverage cutting-edge technology to provide unparalleled fleet management capabilities:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 mt-1">
                    <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Global Satellite Coverage</h3>
                    <p className="text-gray-600">Stay connected to your fleet anywhere in the world, even in the most remote locations.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 mt-1">
                    <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Artificial Intelligence Analytics</h3>
                    <p className="text-gray-600">Leverage AI-powered insights to optimize routes, reduce fuel consumption, and predict maintenance needs.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 mt-1">
                    <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Real-time Security Monitoring</h3>
                    <p className="text-gray-600">Protect your assets with advanced theft prevention, remote immobilization, and instant security alerts.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 mt-1">
                    <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Comprehensive Reporting</h3>
                    <p className="text-gray-600">Access detailed analytics on fleet performance, driver behavior, and maintenance records.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[500px] bg-gray-200 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1585264550248-1778be3b9813?q=80&w=1974&auto=format&fit=crop"
                alt="Fleet management technology"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="py-20 px-4 bg-primary text-white">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Fleet Management?</h2>
          <p className="text-xl max-w-3xl mx-auto mb-10">
            Join hundreds of enterprises worldwide that trust onSAT for their fleet management needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlassButton size="lg">Get Started Now</GlassButton>
            <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
              Contact Sales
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
    case 'satellite':
      return "M6 10.6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1m5 5.6V12a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1M12 3v18m0-10 7-3.8M12 11l-7-3.8M21 16.2A9 9 0 0 1 12 21a9 9 0 0 1-9-4.8";
    case 'brain':
      return "M9.5 2a2.5 2.5 0 0 1 2.5 2.5c0 .91-.48 1.71-1.2 2.16M15 2a2.5 2.5 0 0 0-2.5 2.5c0 .91.48 1.71 1.2 2.16M12 13h.01M9 7.07a2.5 2.5 0 0 0 0 4.86M15 7.07a2.5 2.5 0 0 1 0 4.86M9 16.66c.34.17.65.34 1 .34.37 0 .77-.13 1.06-.3M13 17c.29.18.69.3 1.06.3.35 0 .66-.17 1-.34M18 9.25c.5.15.9.62.9 1.25s-.4 1.1-.9 1.25M6 9.25c-.5.15-.9.62-.9 1.25s.4 1.1.9 1.25M14 20c-.57.9-2.11 1-2.11 1s-1.54-.1-2.11-1M5 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z";
    case 'shield':
      return "M20 13V7.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 7.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.85M8 11V7m8 4V7m-5 9h2";
    case 'line-chart':
      return "M3 3v18h18M7 13l4-4 4 4 4-4";
    case 'smartphone':
      return "M12 16v.01M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z";
    case 'cog':
      return "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z";
    default:
      return "M12 12h.01";
  }
}