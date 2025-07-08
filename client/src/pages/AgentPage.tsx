import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AgentAuth } from '@/components/ui/agent-auth';
import { apiRequest } from '@/lib/queryClient';
import { 
  Settings, 
  Wrench, 
  CheckCircle2, 
  MapPin, 
  Smartphone, 
  Wifi, 
  Battery, 
  Signal,
  Users,
  Award,
  BookOpen,
  Phone,
  LogOut
} from 'lucide-react';

export default function AgentPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [agentNumber, setAgentNumber] = useState('');

  // Check for existing authentication on component mount
  useEffect(() => {
    const checkExistingAuth = async () => {
      const sessionId = localStorage.getItem('agentSessionId');
      const storedAgentNumber = localStorage.getItem('agentNumber');
      
      if (sessionId && storedAgentNumber) {
        try {
          const response = await apiRequest('/api/agent/verify', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ sessionId }),
          });

          const data = await response.json();
          
          if (data.success) {
            setIsAuthenticated(true);
            setAgentNumber(storedAgentNumber);
          } else {
            // Session expired or invalid, clear localStorage
            localStorage.removeItem('agentSessionId');
            localStorage.removeItem('agentNumber');
          }
        } catch (error) {
          console.error('Auth check error:', error);
          localStorage.removeItem('agentSessionId');
          localStorage.removeItem('agentNumber');
        }
      }
      
      setIsCheckingAuth(false);
    };

    checkExistingAuth();
  }, []);

  const handleAuthenticated = (sessionId: string, agentNum: string) => {
    setIsAuthenticated(true);
    setAgentNumber(agentNum);
  };

  const handleLogout = async () => {
    const sessionId = localStorage.getItem('agentSessionId');
    
    if (sessionId) {
      try {
        await apiRequest('/api/agent/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sessionId }),
        });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    
    localStorage.removeItem('agentSessionId');
    localStorage.removeItem('agentNumber');
    setIsAuthenticated(false);
    setAgentNumber('');
  };

  // Show loading state while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Show authentication form if not authenticated
  if (!isAuthenticated) {
    return <AgentAuth onAuthenticated={handleAuthenticated} />;
  }

  const agentServices = [
    {
      icon: <Settings className="h-8 w-8 text-primary" />,
      title: "Asset Installation",
      description: "Professional installation of onSAT tracking devices, sensors, and communication modules across all vehicle types."
    },
    {
      icon: <Wrench className="h-8 w-8 text-primary" />,
      title: "System Configuration",
      description: "Complete setup and configuration of tracking systems, custom alert parameters, and fleet management settings."
    },
    {
      icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
      title: "Asset Activation",
      description: "Professional activation of installed assets with full system testing and validation to ensure optimal performance."
    },
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: "GPS Calibration",
      description: "Precise GPS calibration and geo-fence setup for accurate location tracking and automated reporting."
    }
  ];

  const activationSteps = [
    {
      step: "1",
      title: "Site Assessment",
      description: "Comprehensive evaluation of vehicle fleet and installation requirements",
      details: [
        "Vehicle compatibility assessment",
        "Power source evaluation",
        "Antenna placement optimization",
        "Installation timeline planning"
      ]
    },
    {
      step: "2", 
      title: "Hardware Installation",
      description: "Professional installation of tracking devices and sensors",
      details: [
        "Device mounting and securing",
        "Power connection and wiring",
        "Antenna installation and positioning",
        "Sensor integration and calibration"
      ]
    },
    {
      step: "3",
      title: "System Configuration",
      description: "Complete setup of tracking parameters and fleet settings",
      details: [
        "Device registration and pairing",
        "Custom alert configuration",
        "Reporting parameter setup",
        "User access and permissions"
      ]
    },
    {
      step: "4",
      title: "Testing & Activation",
      description: "Comprehensive testing and live system activation",
      details: [
        "Signal strength verification",
        "GPS accuracy testing",
        "Alert system validation",
        "Live tracking confirmation"
      ]
    }
  ];

  const technicalRequirements = [
    {
      category: "Device Compatibility",
      items: [
        "All vehicle types (light, heavy, commercial)",
        "12V and 24V electrical systems",
        "OBD-II port access required",
        "Backup battery integration available"
      ]
    },
    {
      category: "Network Requirements",
      items: [
        "GSM/3G/4G cellular coverage",
        "Satellite backup communication",
        "GPS signal accessibility",
        "Optional WiFi connectivity"
      ]
    },
    {
      category: "Installation Environment",
      items: [
        "Indoor/outdoor installation capability",
        "Temperature range: -40°C to +85°C",
        "IP67 waterproof rating",
        "Vibration and shock resistant"
      ]
    }
  ];

  const certifications = [
    {
      title: "Certified Installation Technician",
      description: "Complete training on onSAT hardware installation and configuration",
      duration: "40 hours"
    },
    {
      title: "Advanced System Configuration",
      description: "Specialized training for complex fleet setups and custom configurations",
      duration: "24 hours"
    },
    {
      title: "Troubleshooting & Maintenance",
      description: "Comprehensive training on system diagnostics and maintenance procedures",
      duration: "16 hours"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4 py-16">
          {/* Agent Header with Logout */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm opacity-80">Logged in as Agent</p>
                <p className="font-semibold">{agentNumber}</p>
              </div>
            </div>
            <Button 
              onClick={handleLogout}
              variant="outline" 
              size="sm"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              onSAT Agent Portal
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Professional installation and activation of fleet tracking assets
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                View Tools & Equipment
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Training Resources
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="process">Activation Process</TabsTrigger>
            <TabsTrigger value="requirements">Requirements</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="space-y-16">
              {/* Agent Services */}
              <section>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Agent Services</h2>
                  <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Our certified agents provide comprehensive installation and activation services for onSAT tracking systems
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {agentServices.map((service, index) => (
                    <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-8 text-center">
                        <div className="mb-4 flex justify-center">
                          {service.icon}
                        </div>
                        <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                        <p className="text-gray-600">{service.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Agent Benefits */}
              <section className="bg-white rounded-lg p-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Become an onSAT Agent?</h2>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Award className="h-6 w-6 text-green-600 mt-1" />
                        <div>
                          <h4 className="font-semibold">Certified Expertise</h4>
                          <p className="text-gray-600">Comprehensive training and certification program</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Users className="h-6 w-6 text-blue-600 mt-1" />
                        <div>
                          <h4 className="font-semibold">Growing Market</h4>
                          <p className="text-gray-600">Expanding fleet tracking industry with increasing demand</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Smartphone className="h-6 w-6 text-purple-600 mt-1" />
                        <div>
                          <h4 className="font-semibold">Advanced Technology</h4>
                          <p className="text-gray-600">Work with cutting-edge satellite and GPS tracking systems</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-6 w-6 text-orange-600 mt-1" />
                        <div>
                          <h4 className="font-semibold">Ongoing Support</h4>
                          <p className="text-gray-600">24/7 technical support and business development assistance</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Agent Statistics</h3>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">500+</div>
                        <div className="text-sm text-gray-600">Active Agents</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">98%</div>
                        <div className="text-sm text-gray-600">Success Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">50K+</div>
                        <div className="text-sm text-gray-600">Assets Activated</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-orange-600">24/7</div>
                        <div className="text-sm text-gray-600">Support Available</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </TabsContent>

          <TabsContent value="process">
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Asset Activation Process</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Our systematic approach ensures reliable installation and optimal performance of every tracking asset
                </p>
              </div>
              <div className="space-y-8">
                {activationSteps.map((step, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
                            {step.step}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-lg text-gray-600 mb-4">{step.description}</p>
                          <div className="grid md:grid-cols-2 gap-3">
                            {step.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <span className="text-sm text-gray-700">{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="requirements">
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Technical Requirements</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Understanding the technical specifications and requirements for successful asset installation
                </p>
              </div>
              <div className="grid lg:grid-cols-3 gap-8">
                {technicalRequirements.map((req, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-xl text-center">{req.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {req.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Installation Tools */}
              <section className="bg-white rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Required Installation Tools</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <Wrench className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Basic Tools</h4>
                    <p className="text-sm text-gray-600">Screwdrivers, drill, mounting hardware</p>
                  </div>
                  <div className="text-center">
                    <Battery className="h-12 w-12 text-green-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Electrical</h4>
                    <p className="text-sm text-gray-600">Multimeter, wire strippers, connectors</p>
                  </div>
                  <div className="text-center">
                    <Signal className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Testing</h4>
                    <p className="text-sm text-gray-600">Signal meter, GPS tester, diagnostic tools</p>
                  </div>
                  <div className="text-center">
                    <Wifi className="h-12 w-12 text-orange-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Communication</h4>
                    <p className="text-sm text-gray-600">Laptop, mobile device, network analyzer</p>
                  </div>
                </div>
              </section>
            </div>
          </TabsContent>

          <TabsContent value="training">
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Agent Training Program</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Comprehensive certification program designed to ensure professional installation and activation services
                </p>
              </div>

              {/* Training Modules */}
              <div className="space-y-8">
                {certifications.map((cert, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row gap-6 items-center">
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-full flex items-center justify-center">
                            <BookOpen className="h-8 w-8" />
                          </div>
                        </div>
                        <div className="flex-1 text-center md:text-left">
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{cert.title}</h3>
                          <p className="text-lg text-gray-600 mb-3">{cert.description}</p>
                          <Badge variant="secondary" className="text-sm">
                            Duration: {cert.duration}
                          </Badge>
                        </div>
                        <div className="flex-shrink-0">
                          <Button variant="outline">View Curriculum</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Training Benefits */}
              <section className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Training Benefits</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <Award className="h-12 w-12 text-gold-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Industry Certification</h4>
                    <p className="text-sm text-gray-600">Recognized professional credentials</p>
                  </div>
                  <div className="text-center">
                    <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Comprehensive Materials</h4>
                    <p className="text-sm text-gray-600">Complete technical documentation</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-12 w-12 text-green-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Expert Instructors</h4>
                    <p className="text-sm text-gray-600">Learn from experienced professionals</p>
                  </div>
                  <div className="text-center">
                    <Phone className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Ongoing Support</h4>
                    <p className="text-sm text-gray-600">Continuous learning and assistance</p>
                  </div>
                </div>
              </section>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <section className="mt-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Become an onSAT Agent?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join our network of certified professionals and help businesses optimize their fleet operations with advanced tracking technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
              Apply Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Download Brochure
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}