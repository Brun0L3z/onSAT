import { Code, Book, Key, Database, Zap, Shield, GitBranch, Terminal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { ZohoForm } from '@/components/ui/zoho-form';

export default function DeveloperPage() {
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);

  const apiFeatures = [
    {
      icon: <Database className="h-8 w-8 text-primary" />,
      title: "Real-time Data API",
      description: "Access live vehicle location, status, and telemetry data through our RESTful API endpoints."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Secure Authentication",
      description: "OAuth 2.0 and API key authentication with role-based access control for your applications."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Webhooks & Events",
      description: "Real-time notifications for vehicle events, alerts, and status changes via webhooks."
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "SDKs & Libraries",
      description: "Pre-built SDKs for popular programming languages including Python, JavaScript, Java, and C#."
    }
  ];

  const endpoints = [
    {
      method: "GET",
      endpoint: "/api/v1/vehicles",
      description: "Retrieve list of all vehicles in your fleet",
      response: "Array of vehicle objects with current status"
    },
    {
      method: "GET",
      endpoint: "/api/v1/vehicles/{id}/location",
      description: "Get real-time location data for specific vehicle",
      response: "GPS coordinates, speed, heading, and timestamp"
    },
    {
      method: "POST",
      endpoint: "/api/v1/geofences",
      description: "Create new geofence boundaries",
      response: "Created geofence object with ID"
    },
    {
      method: "GET",
      endpoint: "/api/v1/alerts",
      description: "Retrieve active alerts and notifications",
      response: "Array of alert objects with severity and details"
    }
  ];

  const codeExamples = {
    javascript: `// Initialize onSAT API client
const onSAT = require('@onsat/api-client');
const client = new onSAT.Client({
  apiKey: 'your-api-key',
  baseURL: 'https://api.onsat.com/v1'
});

// Get vehicle locations
async function getFleetLocations() {
  try {
    const vehicles = await client.vehicles.list();
    const locations = await Promise.all(
      vehicles.map(v => client.vehicles.getLocation(v.id))
    );
    return locations;
  } catch (error) {
    console.error('API Error:', error);
  }
}`,
    python: `# onSAT Python SDK
import onsat

# Initialize client
client = onsat.Client(
    api_key='your-api-key',
    base_url='https://api.onsat.com/v1'
)

# Get vehicle data
def get_vehicle_telemetry(vehicle_id):
    try:
        vehicle = client.vehicles.get(vehicle_id)
        location = client.vehicles.get_location(vehicle_id)
        telemetry = client.vehicles.get_telemetry(vehicle_id)
        
        return {
            'vehicle': vehicle,
            'location': location,
            'telemetry': telemetry
        }
    except onsat.APIError as e:
        print(f"API Error: {e}")`,
    curl: `# Get vehicle list
curl -X GET "https://api.onsat.com/v1/vehicles" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json"

# Create geofence
curl -X POST "https://api.onsat.com/v1/geofences" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Warehouse Zone",
    "type": "circle",
    "center": {"lat": 40.7128, "lng": -74.0060},
    "radius": 500
  }'`
  };

  const webhookEvents = [
    {
      event: "vehicle.location.updated",
      description: "Triggered when vehicle location changes",
      frequency: "Real-time"
    },
    {
      event: "vehicle.alert.created",
      description: "New alert generated for vehicle",
      frequency: "Immediate"
    },
    {
      event: "geofence.entry",
      description: "Vehicle enters defined geofence",
      frequency: "Immediate"
    },
    {
      event: "geofence.exit",
      description: "Vehicle exits defined geofence",
      frequency: "Immediate"
    },
    {
      event: "vehicle.maintenance.due",
      description: "Maintenance schedule reminder",
      frequency: "Daily"
    }
  ];

  const integrationGuides = [
    {
      title: "Fleet Management Integration",
      description: "Connect onSAT data with existing fleet management systems",
      technologies: ["REST API", "Webhooks", "Database Sync"]
    },
    {
      title: "Mobile App Development",
      description: "Build custom mobile applications using our SDKs",
      technologies: ["React Native", "Flutter", "Native iOS/Android"]
    },
    {
      title: "Dashboard Integration",
      description: "Embed real-time tracking in your existing dashboards",
      technologies: ["JavaScript SDK", "iFrame Widgets", "Custom UI"]
    },
    {
      title: "IoT Platform Integration",
      description: "Connect with IoT platforms and edge computing systems",
      technologies: ["MQTT", "WebSockets", "Edge APIs"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              <Code className="h-4 w-4 mr-2" />
              Developer Platform
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Build with onSAT APIs
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Powerful APIs and SDKs to integrate fleet management and telematics data into your applications. Build custom solutions with real-time vehicle tracking, analytics, and IoT data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setIsZohoFormOpen(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Get API Access
              </Button>
              <Button size="lg" variant="outline">
                View Documentation
              </Button>
            </div>
          </div>

          {/* API Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-gray-600">API Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">&lt;100ms</div>
              <div className="text-gray-600">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">API Endpoints</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Developer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* API Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive API Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to build powerful fleet management applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {apiFeatures.map((feature, index) => (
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

      {/* API Documentation */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              API Documentation & Examples
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete documentation with code examples and interactive testing.
            </p>
          </div>

          <Tabs defaultValue="endpoints" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="endpoints">API Endpoints</TabsTrigger>
              <TabsTrigger value="examples">Code Examples</TabsTrigger>
              <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
            </TabsList>

            <TabsContent value="endpoints">
              <div className="space-y-4">
                {endpoints.map((endpoint, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <Badge className={`${endpoint.method === 'GET' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {endpoint.method}
                          </Badge>
                          <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono">
                            {endpoint.endpoint}
                          </code>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">{endpoint.description}</p>
                      <p className="text-sm text-gray-500">Returns: {endpoint.response}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="examples">
              <Tabs defaultValue="javascript" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="curl">cURL</TabsTrigger>
                </TabsList>

                {Object.entries(codeExamples).map(([lang, code]) => (
                  <TabsContent key={lang} value={lang}>
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-6">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                          <code>{code}</code>
                        </pre>
                      </CardContent>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>
            </TabsContent>

            <TabsContent value="webhooks">
              <div className="space-y-4">
                {webhookEvents.map((webhook, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{webhook.event}</h3>
                          <p className="text-gray-600 text-sm">{webhook.description}</p>
                        </div>
                        <Badge variant="outline">{webhook.frequency}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Integration Guides */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Integration Guides
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Step-by-step guides for common integration scenarios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {integrationGuides.map((guide, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">{guide.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{guide.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {guide.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    View Guide
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Tools */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Developer Tools & Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to build, test, and deploy your applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Terminal className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">API Testing Console</h3>
                <p className="text-gray-600 mb-4">Interactive console to test API endpoints in real-time</p>
                <Button variant="outline">Open Console</Button>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Book className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Documentation</h3>
                <p className="text-gray-600 mb-4">Comprehensive API documentation with examples</p>
                <Button variant="outline">View Docs</Button>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <GitBranch className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Code Samples</h3>
                <p className="text-gray-600 mb-4">Ready-to-use code samples and templates</p>
                <Button variant="outline">Browse GitHub</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Start Building Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get instant access to our APIs and start integrating fleet management data into your applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setIsZohoFormOpen(true)}
            >
              Get API Key
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Contact Developer Support
            </Button>
          </div>
        </div>
      </section>

      {/* Zoho Form Dialog */}
      <ZohoForm open={isZohoFormOpen} onOpenChange={setIsZohoFormOpen} />
    </div>
  );
}