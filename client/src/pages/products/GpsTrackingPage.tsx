import { MapPin, Satellite, Shield, Clock, Globe, Zap, Users, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { ZohoForm } from '@/components/ui/zoho-form';

export default function GpsTrackingPage() {
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);

  const features = [
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: "Precision Location Tracking",
      description: "Get accurate GPS coordinates with sub-meter precision using advanced satellite technology and ground-based correction systems."
    },
    {
      icon: <Satellite className="h-8 w-8 text-primary" />,
      title: "Satellite Communication",
      description: "Maintain connectivity even in remote areas with our hybrid satellite-cellular communication system."
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Real-time Updates",
      description: "Receive location updates every 10 seconds with configurable reporting intervals based on your needs."
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Global Coverage",
      description: "Track vehicles worldwide with our extensive network of satellites and ground stations."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Advanced Security",
      description: "End-to-end encryption and secure data transmission protect your fleet information."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Instant Alerts",
      description: "Get immediate notifications for route deviations, speed violations, and unauthorized usage."
    }
  ];

  const benefits = [
    {
      title: "Reduce Operational Costs",
      description: "Optimize routes and reduce fuel consumption by up to 25%",
      metric: "25% Cost Reduction"
    },
    {
      title: "Improve Driver Safety",
      description: "Monitor driver behavior and reduce accidents with real-time alerts",
      metric: "40% Fewer Incidents"
    },
    {
      title: "Enhance Customer Service",
      description: "Provide accurate ETAs and real-time delivery updates",
      metric: "95% On-time Delivery"
    },
    {
      title: "Increase Fleet Utilization",
      description: "Maximize vehicle usage and reduce idle time",
      metric: "30% Better Utilization"
    }
  ];

  const industries = [
    { name: "Logistics & Transportation", icon: "🚛" },
    { name: "Construction", icon: "🏗️" },
    { name: "Mining", icon: "⛏️" },
    { name: "Emergency Services", icon: "🚨" },
    { name: "Public Transportation", icon: "🚌" },
    { name: "Field Services", icon: "🔧" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              <MapPin className="h-4 w-4 mr-2" />
              Real-time GPS Tracking
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Precision GPS Tracking for Your Fleet
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Monitor your vehicles in real-time with sub-meter accuracy using our advanced GPS tracking system powered by satellite technology and AI-driven analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setIsZohoFormOpen(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-gray-600">Uptime Guarantee</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">10s</div>
              <div className="text-gray-600">Update Frequency</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Global</div>
              <div className="text-gray-600">Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advanced GPS Tracking Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our GPS tracking system combines cutting-edge satellite technology with AI-powered analytics to deliver unparalleled fleet visibility.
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

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Measurable Business Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time GPS tracking delivers tangible results that impact your bottom line.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600 mb-4">{benefit.description}</p>
                    </div>
                    <div className="ml-6">
                      <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold whitespace-nowrap">
                        {benefit.metric}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted Across Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our GPS tracking solutions are deployed across diverse industries worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{industry.icon}</div>
                  <h3 className="font-semibold text-gray-900 text-sm">{industry.name}</h3>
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
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-6 w-6 mr-2 text-primary" />
                  Tracking Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Position Accuracy</span>
                    <span className="font-semibold">±1 meter</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Update Frequency</span>
                    <span className="font-semibold">Every 10 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Speed Accuracy</span>
                    <span className="font-semibold">±0.1 km/h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cold Start Time</span>
                    <span className="font-semibold">&lt;30 seconds</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-6 w-6 mr-2 text-primary" />
                  System Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Concurrent Vehicles</span>
                    <span className="font-semibold">Unlimited</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Data Retention</span>
                    <span className="font-semibold">2 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">API Rate Limit</span>
                    <span className="font-semibold">1000 req/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Uptime SLA</span>
                    <span className="font-semibold">99.9%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Fleet Management?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of businesses worldwide who trust onSAT for their GPS tracking needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setIsZohoFormOpen(true)}
            >
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Zoho Form Dialog */}
      <ZohoForm open={isZohoFormOpen} onOpenChange={setIsZohoFormOpen} />
    </div>
  );
}