import { Box, Eye, BarChart3, Shield, Zap, AlertTriangle, Settings, Truck, Battery, Thermometer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useState } from 'react';
import { ZohoForm } from '@/components/ui/zoho-form';

export default function AssetMonitoringPage() {
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);

  const features = [
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: "Real-time Asset Visibility",
      description: "Monitor all your assets in real-time with comprehensive status updates, location tracking, and operational metrics."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "Performance Analytics",
      description: "Advanced analytics and reporting tools to track asset performance, utilization rates, and efficiency metrics."
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-primary" />,
      title: "Proactive Alerts",
      description: "Intelligent alert system that notifies you of potential issues before they become critical problems."
    },
    {
      icon: <Settings className="h-8 w-8 text-primary" />,
      title: "Condition Monitoring",
      description: "Monitor critical parameters like temperature, vibration, pressure, and other key indicators of asset health."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Security Monitoring",
      description: "Track unauthorized access, tampering attempts, and security breaches with instant notifications."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Automated Workflows",
      description: "Set up automated responses to specific conditions, reducing manual intervention and improving efficiency."
    }
  ];

  const monitoringMetrics = [
    {
      category: "Engine Performance",
      metrics: [
        { name: "Engine Temperature", value: 89, unit: "°C", status: "normal" },
        { name: "Oil Pressure", value: 45, unit: "PSI", status: "normal" },
        { name: "RPM", value: 1850, unit: "RPM", status: "normal" },
        { name: "Fuel Level", value: 78, unit: "%", status: "normal" }
      ]
    },
    {
      category: "Environmental",
      metrics: [
        { name: "Ambient Temperature", value: 25, unit: "°C", status: "normal" },
        { name: "Humidity", value: 65, unit: "%", status: "normal" },
        { name: "Vibration Level", value: 2.3, unit: "mm/s", status: "warning" },
        { name: "Noise Level", value: 68, unit: "dB", status: "normal" }
      ]
    },
    {
      category: "Electrical",
      metrics: [
        { name: "Battery Voltage", value: 12.6, unit: "V", status: "normal" },
        { name: "Alternator Output", value: 14.2, unit: "V", status: "normal" },
        { name: "Power Consumption", value: 234, unit: "W", status: "normal" },
        { name: "Signal Strength", value: 85, unit: "%", status: "normal" }
      ]
    }
  ];

  const assetTypes = [
    {
      type: "Heavy Machinery",
      description: "Construction equipment, mining machinery, and industrial assets",
      sensors: ["Engine diagnostics", "Hydraulic pressure", "Track tension", "Temperature"],
      icon: "🚜"
    },
    {
      type: "Fleet Vehicles",
      description: "Trucks, delivery vehicles, and commercial transportation",
      sensors: ["Engine health", "Fuel consumption", "Brake condition", "Tire pressure"],
      icon: "🚛"
    },
    {
      type: "Containers & Cargo",
      description: "Shipping containers, trailers, and portable assets",
      sensors: ["Door status", "Temperature", "Humidity", "Shock detection"],
      icon: "📦"
    },
    {
      type: "Generators & Equipment",
      description: "Backup generators, pumps, and stationary equipment",
      sensors: ["Fuel level", "Operating hours", "Load capacity", "Maintenance alerts"],
      icon: "⚡"
    }
  ];

  const benefits = [
    {
      title: "Reduce Downtime",
      description: "Predictive maintenance alerts help prevent unexpected failures",
      improvement: "Up to 40% reduction"
    },
    {
      title: "Extend Asset Life",
      description: "Optimal operating conditions and timely maintenance",
      improvement: "25% longer lifespan"
    },
    {
      title: "Lower Operating Costs",
      description: "Efficient resource utilization and reduced emergency repairs",
      improvement: "30% cost savings"
    },
    {
      title: "Improve Safety",
      description: "Early detection of hazardous conditions and safety risks",
      improvement: "50% fewer incidents"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              <Box className="h-4 w-4 mr-2" />
              Asset Monitoring
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Asset Monitoring Solutions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Monitor, analyze, and optimize your valuable assets with our advanced IoT sensors and AI-powered analytics platform. Prevent failures, reduce costs, and maximize asset performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setIsZohoFormOpen(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Start Monitoring
              </Button>
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-gray-600">Assets Monitored</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-gray-600">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">40%</div>
              <div className="text-gray-600">Downtime Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advanced Asset Monitoring Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive monitoring platform provides complete visibility into your asset health and performance.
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

      {/* Live Monitoring Dashboard */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Live Monitoring Dashboard
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time data visualization and monitoring capabilities for comprehensive asset oversight.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {monitoringMetrics.map((category, categoryIndex) => (
              <Card key={categoryIndex} className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">{metric.name}</span>
                          <span className={`text-sm font-semibold ${getStatusColor(metric.status)}`}>
                            {metric.value} {metric.unit}
                          </span>
                        </div>
                        <Progress 
                          value={typeof metric.value === 'number' ? Math.min(metric.value, 100) : 0} 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Asset Types */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Monitor Any Type of Asset
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our flexible monitoring solutions adapt to various asset types and industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {assetTypes.map((asset, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{asset.icon}</div>
                    <div>
                      <CardTitle className="text-xl">{asset.type}</CardTitle>
                      <p className="text-gray-600 text-sm mt-1">{asset.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Monitored Parameters:</h4>
                    <div className="flex flex-wrap gap-2">
                      {asset.sensors.map((sensor, sensorIndex) => (
                        <Badge key={sensorIndex} variant="secondary" className="text-xs">
                          {sensor}
                        </Badge>
                      ))}
                    </div>
                  </div>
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
              Proven Business Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Asset monitoring delivers measurable improvements to your operations and bottom line.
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
                        {benefit.improvement}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Seamless Integration
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Integrate with your existing systems and workflows for a unified monitoring experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Settings className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">ERP Integration</h3>
                <p className="text-gray-600">Connect with SAP, Oracle, and other enterprise systems</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Analytics Platforms</h3>
                <p className="text-gray-600">Export data to Power BI, Tableau, and other BI tools</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <AlertTriangle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Alert Systems</h3>
                <p className="text-gray-600">Integrate with email, SMS, and ticketing systems</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Start Monitoring Your Assets Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Protect your investments and optimize performance with comprehensive asset monitoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setIsZohoFormOpen(true)}
            >
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Zoho Form Dialog */}
      <ZohoForm open={isZohoFormOpen} onOpenChange={setIsZohoFormOpen} />
    </div>
  );
}