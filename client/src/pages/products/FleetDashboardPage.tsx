import { LayoutDashboard, MapPin, BarChart3, AlertTriangle, Clock, Fuel, Users, TrendingUp, Activity, Shield, Eye, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { ZohoForm } from '@/components/ui/zoho-form';

export default function FleetDashboardPage() {
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);

  const dashboardFeatures = [
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: "Real-time Fleet Tracking",
      description: "Monitor all vehicles in real-time with GPS precision and live location updates on interactive maps."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "Performance Analytics",
      description: "Comprehensive analytics dashboard with KPIs, trends, and insights to optimize fleet operations."
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-primary" />,
      title: "Intelligent Alerts",
      description: "Proactive alert system for maintenance, security breaches, route deviations, and emergency situations."
    },
    {
      icon: <Fuel className="h-8 w-8 text-primary" />,
      title: "Fuel Management",
      description: "Track fuel consumption, identify inefficiencies, and optimize routes to reduce operational costs."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Driver Management",
      description: "Monitor driver behavior, track performance metrics, and ensure compliance with safety standards."
    },
    {
      icon: <Settings className="h-8 w-8 text-primary" />,
      title: "Maintenance Scheduling",
      description: "Automated maintenance reminders and scheduling based on mileage, engine hours, and usage patterns."
    }
  ];

  const liveMetrics = [
    { label: "Active Vehicles", value: 247, total: 250, status: "operational" },
    { label: "On Route", value: 189, total: 247, status: "moving" },
    { label: "Idle", value: 42, total: 247, status: "idle" },
    { label: "Maintenance", value: 16, total: 247, status: "maintenance" }
  ];

  const performanceData = [
    {
      category: "Fleet Efficiency",
      metrics: [
        { name: "Average Speed", value: 45, unit: "km/h", target: 50, status: "normal" },
        { name: "Fuel Efficiency", value: 12.5, unit: "L/100km", target: 13.0, status: "good" },
        { name: "Route Optimization", value: 87, unit: "%", target: 85, status: "good" },
        { name: "Utilization Rate", value: 78, unit: "%", target: 80, status: "warning" }
      ]
    },
    {
      category: "Driver Performance",
      metrics: [
        { name: "Safety Score", value: 92, unit: "%", target: 90, status: "good" },
        { name: "On-time Delivery", value: 89, unit: "%", target: 95, status: "warning" },
        { name: "Compliance Rate", value: 96, unit: "%", target: 95, status: "good" },
        { name: "Training Complete", value: 85, unit: "%", target: 100, status: "warning" }
      ]
    },
    {
      category: "Vehicle Health",
      metrics: [
        { name: "Maintenance Current", value: 94, unit: "%", target: 95, status: "normal" },
        { name: "Engine Health", value: 88, unit: "%", target: 85, status: "good" },
        { name: "Tire Condition", value: 76, unit: "%", target: 80, status: "warning" },
        { name: "Battery Status", value: 91, unit: "%", target: 85, status: "good" }
      ]
    }
  ];

  const alertTypes = [
    {
      type: "Speed Violations",
      count: 12,
      severity: "warning",
      description: "Vehicles exceeding speed limits"
    },
    {
      type: "Maintenance Due",
      count: 8,
      severity: "info",
      description: "Vehicles requiring scheduled maintenance"
    },
    {
      type: "Route Deviations",
      count: 5,
      severity: "warning",
      description: "Vehicles off designated routes"
    },
    {
      type: "Emergency Alerts",
      count: 2,
      severity: "critical",
      description: "Critical security or safety incidents"
    }
  ];

  const dashboardBenefits = [
    {
      title: "Reduce Operating Costs",
      description: "Optimize routes, reduce fuel consumption, and minimize maintenance expenses",
      improvement: "25% cost reduction"
    },
    {
      title: "Improve Safety",
      description: "Monitor driver behavior and vehicle conditions to prevent accidents",
      improvement: "40% fewer incidents"
    },
    {
      title: "Increase Efficiency",
      description: "Real-time visibility and analytics to optimize fleet utilization",
      improvement: "30% efficiency gain"
    },
    {
      title: "Enhance Compliance",
      description: "Automated reporting and monitoring for regulatory compliance",
      improvement: "99% compliance rate"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'normal': return 'text-blue-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'info': return 'bg-blue-100 text-blue-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Fleet Dashboard
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Fleet Management Dashboard
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Centralized command center for your entire fleet operations. Monitor, analyze, and optimize your vehicles, drivers, and routes in real-time with powerful analytics and intelligent insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setIsZohoFormOpen(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Access Dashboard
              </Button>
              <Button size="lg" variant="outline">
                Schedule Demo
              </Button>
            </div>
          </div>

          {/* Live Fleet Status */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {liveMetrics.map((metric, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                    <div className="text-sm text-gray-600 mb-2">{metric.label}</div>
                    {metric.total && (
                      <Progress 
                        value={(metric.value / metric.total) * 100} 
                        className="h-2"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Fleet Visibility
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dashboard provides comprehensive insights and control over every aspect of your fleet operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dashboardFeatures.map((feature, index) => (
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

      {/* Dashboard Interface */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Interactive Dashboard Interface
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time data visualization and analytics for informed decision making.
            </p>
          </div>

          <Tabs defaultValue="performance" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
              <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="performance">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {performanceData.map((category, categoryIndex) => (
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
                                {metric.value}{metric.unit}
                              </span>
                            </div>
                            <Progress 
                              value={Math.min((metric.value / metric.target) * 100, 100)} 
                              className="h-2"
                            />
                            <div className="text-xs text-gray-500">
                              Target: {metric.target}{metric.unit}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="alerts">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {alertTypes.map((alert, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <AlertTriangle className="h-6 w-6 text-yellow-500 mr-3" />
                          <h3 className="text-lg font-semibold text-gray-900">{alert.type}</h3>
                        </div>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.count} alerts
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm">{alert.description}</p>
                      <Button variant="outline" size="sm" className="mt-4">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <div className="text-2xl font-bold text-gray-900 mb-2">15%</div>
                    <div className="text-sm text-gray-600">Fuel Savings</div>
                    <div className="text-xs text-green-600 mt-1">vs last month</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <div className="text-2xl font-bold text-gray-900 mb-2">22min</div>
                    <div className="text-sm text-gray-600">Avg Delivery Time</div>
                    <div className="text-xs text-blue-600 mt-1">12% improvement</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Activity className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <div className="text-2xl font-bold text-gray-900 mb-2">94%</div>
                    <div className="text-sm text-gray-600">Fleet Utilization</div>
                    <div className="text-xs text-purple-600 mt-1">Above target</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Shield className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                    <div className="text-2xl font-bold text-gray-900 mb-2">98.5%</div>
                    <div className="text-sm text-gray-600">Safety Score</div>
                    <div className="text-xs text-orange-600 mt-1">Industry leading</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Measurable Business Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our fleet dashboard delivers quantifiable improvements to your operations and profitability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dashboardBenefits.map((benefit, index) => (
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

      {/* Integration & Customization */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Customizable & Integrated
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailor the dashboard to your specific needs and integrate with existing business systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Eye className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Custom Views</h3>
                <p className="text-gray-600">Create personalized dashboards for different roles and departments</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Settings className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">API Integration</h3>
                <p className="text-gray-600">Connect with ERP, CRM, and other business management systems</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Reports</h3>
                <p className="text-gray-600">Generate detailed reports for compliance, analysis, and decision making</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Transform Your Fleet Operations Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get complete visibility and control over your fleet with our comprehensive dashboard solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setIsZohoFormOpen(true)}
            >
              Request Demo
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