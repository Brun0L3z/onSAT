import { Satellite, Wifi, Globe, Shield, Zap, Signal, Radio, Antenna } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { ZohoForm } from '@/components/ui/zoho-form';
import { CoverageMapDialog } from '@/components/ui/coverage-map-dialog';

export default function SatelliteCommunicationPage() {
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);
  const [isCoverageMapOpen, setIsCoverageMapOpen] = useState(false);

  const features = [
    {
      icon: <Satellite className="h-8 w-8 text-primary" />,
      title: "Global Satellite Network",
      description: "Access to multiple satellite constellations including geostationary and low Earth orbit satellites for comprehensive global coverage."
    },
    {
      icon: <Signal className="h-8 w-8 text-primary" />,
      title: "Redundant Connectivity",
      description: "Automatic failover between satellite and cellular networks ensures continuous communication even in challenging environments."
    },
    {
      icon: <Radio className="h-8 w-8 text-primary" />,
      title: "Two-Way Communication",
      description: "Send commands and receive real-time data from your fleet anywhere on Earth with our bidirectional satellite system."
    },
    {
      icon: <Wifi className="h-8 w-8 text-primary" />,
      title: "High-Speed Data Transfer",
      description: "Transfer critical fleet data at speeds up to 1 Mbps via satellite for comprehensive fleet management capabilities."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Secure Transmission",
      description: "Military-grade encryption protects all satellite communications from interception and tampering."
    },
    {
      icon: <Antenna className="h-8 w-8 text-primary" />,
      title: "Smart Antenna Technology",
      description: "Auto-tracking antennas maintain optimal signal strength and automatically adjust for satellite movement."
    }
  ];

  const capabilities = [
    {
      title: "Emergency Communication",
      description: "SOS messaging and emergency alerts via satellite when cellular networks are unavailable",
      icon: "🚨"
    },
    {
      title: "Remote Asset Monitoring",
      description: "Monitor equipment and vehicles in the most remote locations on Earth",
      icon: "🛰️"
    },
    {
      title: "Weather Independence",
      description: "Maintain communications during storms, natural disasters, and extreme weather",
      icon: "⛈️"
    },
    {
      title: "Maritime & Aviation",
      description: "Specialized solutions for ships at sea and aircraft in flight",
      icon: "🚢"
    }
  ];

  const applications = [
    {
      industry: "Mining Operations",
      description: "Monitor remote mining equipment and personnel in areas without cellular coverage",
      benefits: ["Equipment diagnostics", "Safety monitoring", "Production tracking"]
    },
    {
      industry: "Maritime Logistics",
      description: "Track cargo ships and fishing vessels across international waters",
      benefits: ["Vessel tracking", "Cargo monitoring", "Weather updates"]
    },
    {
      industry: "Oil & Gas",
      description: "Monitor pipelines and drilling operations in remote locations",
      benefits: ["Pipeline integrity", "Equipment status", "Environmental monitoring"]
    },
    {
      industry: "Emergency Services",
      description: "Maintain communications during natural disasters and crisis situations",
      benefits: ["Disaster response", "Rescue coordination", "Public safety"]
    }
  ];

  const specifications = [
    {
      category: "Coverage",
      specs: [
        { parameter: "Global Coverage", value: "99.8% land mass" },
        { parameter: "Ocean Coverage", value: "100% including polar regions" },
        { parameter: "Satellite Constellations", value: "Multiple LEO & GEO" },
        { parameter: "Redundancy", value: "Triple satellite backup" }
      ]
    },
    {
      category: "Performance",
      specs: [
        { parameter: "Data Speed", value: "Up to 1 Mbps" },
        { parameter: "Latency", value: "500ms - 1.5s" },
        { parameter: "Message Delivery", value: "99.9% success rate" },
        { parameter: "Update Frequency", value: "Configurable 1-60 min" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              <Satellite className="h-4 w-4 mr-2" />
              Satellite Communication
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Global Satellite Communication Network
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Stay connected anywhere on Earth with our advanced satellite communication system. Ensure continuous fleet monitoring and emergency communications even in the most remote locations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setIsZohoFormOpen(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Get Satellite Coverage
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setIsCoverageMapOpen(true)}
              >
                Coverage Map
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">99.8%</div>
              <div className="text-gray-600">Global Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">&lt;1.5s</div>
              <div className="text-gray-600">Max Latency</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Availability</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">256-bit</div>
              <div className="text-gray-600">Encryption</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advanced Satellite Communication Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our satellite communication system leverages multiple satellite constellations and advanced ground infrastructure for reliable global connectivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Critical Communication Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Essential communication features for mission-critical operations in remote and challenging environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start">
                    <div className="text-4xl mr-6">{capability.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{capability.title}</h3>
                      <p className="text-gray-600">{capability.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Industry Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Satellite communication solutions tailored for specific industry requirements and operational challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applications.map((application, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">{application.industry}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{application.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Key Benefits:</h4>
                    <ul className="space-y-1">
                      {application.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Technical Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {specifications.map((spec, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-6 w-6 mr-2 text-primary" />
                    {spec.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {spec.specs.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex justify-between">
                        <span className="text-gray-600">{item.parameter}</span>
                        <span className="font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Map Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Global Coverage Network
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Our satellite network provides comprehensive coverage across all continents and oceans.
            </p>
          </div>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg p-8 text-center">
                <Globe className="h-24 w-24 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Interactive Coverage Map</h3>
                <p className="text-gray-600 mb-6">
                  Explore our real-time satellite coverage map to see signal strength and availability in your area of operations.
                </p>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => setIsCoverageMapOpen(true)}
                >
                  View Coverage Map
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Connect Your Fleet Globally
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Don't let remote locations limit your operations. Deploy satellite communication for true global connectivity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setIsZohoFormOpen(true)}
            >
              Request Satellite Quote
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Speak with Expert
            </Button>
          </div>
        </div>
      </section>

      {/* Zoho Form Dialog */}
      <ZohoForm open={isZohoFormOpen} onOpenChange={setIsZohoFormOpen} />
      
      {/* Coverage Map Dialog */}
      <CoverageMapDialog open={isCoverageMapOpen} onOpenChange={setIsCoverageMapOpen} />
    </div>
  );
}