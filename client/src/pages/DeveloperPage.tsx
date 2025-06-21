
import { Code, Book, Key, Database, Zap, Shield, GitBranch, Terminal, Clock, Copy, CheckCircle, Star, Users, Globe, Rocket } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState, useEffect } from 'react';
import { ZohoForm } from '@/components/ui/zoho-form';

export default function DeveloperPage() {
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, language: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(language);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  useEffect(() => {
    // Add scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const apiFeatures = [
    {
      icon: <Database className="h-8 w-8 text-primary" />,
      title: "Live Vehicle Data API",
      description: "Access real-time vehicle location, status, GPS data, and telemetry information for your entire fleet.",
      highlight: "Real-time Updates"
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Company-Based Access",
      description: "Secure authentication with username/password credentials and company-specific data access control.",
      highlight: "Enterprise Security"
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Real-time Updates",
      description: "Get live updates every 2 minutes with current vehicle positions, speed, ignition status, and more.",
      highlight: "2 Min Intervals"
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Multiple Languages",
      description: "Complete code examples in Python, JavaScript, PHP, and cURL for easy integration.",
      highlight: "4+ Languages"
    }
  ];

  const endpoints = [
    {
      method: "GET",
      endpoint: "ServerIP/webservice?token=getLiveData&user={UserName}&pass={Password}&company={CompanyName}&format=json",
      description: "Retrieve live vehicle data for your company",
      response: "JSON object with VehicleData array containing real-time tracking information"
    }
  ];

  const codeExamples = {
    javascript: `// onSAT Live Data API - JavaScript/Node.js
const https = require('https');

function getOnsatLiveData(serverIp, username, password, companyName) {
  return new Promise((resolve, reject) => {
    const apiUrl = \`http://\${serverIp}/webservice?token=getLiveData&user=\${encodeURIComponent(username)}&pass=\${encodeURIComponent(password)}&company=\${encodeURIComponent(companyName)}&format=json\`;
    
    https.get(apiUrl, { timeout: 10000 }, (response) => {
      let data = '';
      
      response.on('data', (chunk) => {
        data += chunk;
      });
      
      response.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve(jsonData);
        } catch (error) {
          // Handle plain text error responses
          const trimmedData = data.trim();
          if (trimmedData === "No Company Found") {
            reject(new Error("Authentication Failed: No Company Found"));
          } else if (trimmedData === "No User Found") {
            reject(new Error("Authentication Failed: Invalid credentials"));
          } else if (trimmedData === "License Expired") {
            reject(new Error("License Expired"));
          } else {
            reject(new Error(\`Unexpected response: \${trimmedData}\`));
          }
        }
      });
    }).on('error', (error) => {
      reject(error);
    });
  });
}

// Usage example
getOnsatLiveData('YOUR_SERVER_IP', 'yourusername', 'yourpassword', 'COMPANY_NAME')
  .then(data => {
    console.log('Vehicle data:', data.root.VehicleData);
  })
  .catch(error => {
    console.error('API Error:', error.message);
  });`,
    python: `# onSAT Live Data API - Python
import requests
import json

def get_onsat_live_data(server_ip, username, password, company_name):
    """
    Retrieves live vehicle data from the onSAT API.
    
    Args:
        server_ip (str): The IP address or domain of the onSAT server
        username (str): Your onSAT username
        password (str): Your onSAT password
        company_name (str): The company name to retrieve data for
    
    Returns:
        dict: Vehicle data if successful, or error message
    """
    api_url = (
        f"http://{server_ip}/webservice?"
        f"token=getLiveData&"
        f"user={username}&"
        f"pass={password}&"
        f"company={company_name}&"
        f"format=json"
    )
    
    try:
        response = requests.get(api_url, timeout=10)
        response.raise_for_status()
        
        content_type = response.headers.get('Content-Type', '')
        if 'application/json' in content_type:
            return response.json()
        else:
            response_text = response.text.strip()
            if response_text == "No Company Found":
                return {"error": "Authentication Failed: No Company Found"}
            elif response_text == "No User Found":
                return {"error": "Authentication Failed: Invalid credentials"}
            elif response_text == "License Expired":
                return {"error": "License Expired"}
            else:
                return {"error": f"Unexpected response: {response_text}"}
                
    except requests.exceptions.Timeout:
        return {"error": "Request timed out"}
    except requests.exceptions.ConnectionError:
        return {"error": "Could not connect to onSAT server"}
    except Exception as e:
        return {"error": f"An error occurred: {e}"}

# Usage example
if __name__ == "__main__":
    SERVER_IP = "YOUR_SERVER_IP"
    USERNAME = "yourusername"
    PASSWORD = "yourpassword"
    COMPANY = "COMPANY_NAME"
    
    data = get_onsat_live_data(SERVER_IP, USERNAME, PASSWORD, COMPANY)
    
    if "error" in data:
        print(f"API Error: {data['error']}")
    else:
        print("Vehicle data retrieved successfully!")
        vehicles = data.get("root", {}).get("VehicleData", [])
        for vehicle in vehicles:
            print(f"Vehicle: {vehicle.get('Vehicle_No')}, Status: {vehicle.get('Status')}")`,
    curl: `# onSAT Live Data API - cURL
# Replace YOUR_SERVER_IP, yourusername, yourpassword, and COMPANY_NAME with actual values

curl -X GET "http://YOUR_SERVER_IP/webservice?token=getLiveData&user=yourusername&pass=yourpassword&company=COMPANY_NAME&format=json" \\
  --connect-timeout 10 \\
  --max-time 30

# Example response (successful):
# {
#   "root": {
#     "VehicleData": [
#       {
#         "Vehicle_Name": "Fleet001",
#         "Company": "COMPANY_NAME",
#         "Latitude": "22.2991333",
#         "Longitude": "70.8080594",
#         "GPS": "ON",
#         "Vehicle_No": "010203",
#         "Status": "MOVING",
#         "Speed": "45",
#         "Location": "Mumbai",
#         "IGN": "ON",
#         "Power": "ON",
#         "battery_percentage": 95
#       }
#     ]
#   }
# }

# Error responses (plain text):
# "No Company Found" - Company not associated with user
# "No User Found" - Invalid username/password
# "License Expired" - Vehicle or user license expired`
  };

  const vehicleDataFields = [
    {
      field: "Vehicle_Name",
      type: "String",
      description: "Name identifier of the vehicle",
      example: "Fleet001"
    },
    {
      field: "Latitude / Longitude",
      type: "String",
      description: "Current GPS coordinates of the vehicle",
      example: "22.2991333, 70.8080594"
    },
    {
      field: "GPS",
      type: "String",
      description: "GPS status - 'ON' or 'OFF'",
      example: "ON"
    },
    {
      field: "Status",
      type: "String",
      description: "Current vehicle status - 'STOP', 'MOVING', etc.",
      example: "MOVING"
    },
    {
      field: "Speed",
      type: "String",
      description: "Current speed of the vehicle",
      example: "45 km/h"
    },
    {
      field: "IGN",
      type: "String",
      description: "Ignition status - 'ON' or 'OFF'",
      example: "ON"
    },
    {
      field: "Power",
      type: "String",
      description: "Power status - 'ON' or 'OFF'",
      example: "ON"
    },
    {
      field: "battery_percentage",
      type: "Number",
      description: "Device battery percentage (0-100)",
      example: "95"
    }
  ];

  const integrationGuides = [
    {
      title: "Fleet Management System Integration",
      description: "Integrate onSAT live vehicle data into your existing fleet management platform",
      technologies: ["HTTP GET Requests", "JSON Processing", "Database Storage"],
      icon: <Database className="h-6 w-6" />,
      difficulty: "Beginner"
    },
    {
      title: "Mobile Application Development",
      description: "Build mobile apps that display real-time vehicle tracking and status",
      technologies: ["React Native", "Flutter", "Native iOS/Android"],
      icon: <Globe className="h-6 w-6" />,
      difficulty: "Intermediate"
    },
    {
      title: "Business Intelligence Integration",
      description: "Import vehicle data into BI tools for analytics and reporting",
      technologies: ["Scheduled Data Import", "Power BI", "Tableau Connectors"],
      icon: <Users className="h-6 w-6" />,
      difficulty: "Advanced"
    },
    {
      title: "Custom Dashboard Development",
      description: "Create custom web dashboards with live vehicle tracking",
      technologies: ["JavaScript", "Real-time Updates", "Map Integration"],
      icon: <Zap className="h-6 w-6" />,
      difficulty: "Intermediate"
    }
  ];

  const developerTools = [
    {
      title: "API Testing Console",
      description: "Interactive console to test API endpoints in real-time with live response validation",
      icon: <Terminal className="h-12 w-12 text-primary" />,
      features: ["Live Testing", "Response Validation", "Error Debugging"]
    },
    {
      title: "Comprehensive Documentation",
      description: "Complete API documentation with interactive examples and best practices",
      icon: <Book className="h-12 w-12 text-primary" />,
      features: ["Code Examples", "Best Practices", "Troubleshooting"]
    },
    {
      title: "Code Repository",
      description: "Ready-to-use code samples, SDKs, and templates for rapid development",
      icon: <GitBranch className="h-12 w-12 text-primary" />,
      features: ["Sample Code", "SDKs", "Templates"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section with Animated Background */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 fade-in-section">
            <div className="inline-flex items-center mb-6 p-1 bg-white/50 backdrop-blur-sm rounded-full border border-primary/20">
              <Badge className="mr-3 bg-gradient-to-r from-primary to-blue-600 text-white hover:from-primary/90 hover:to-blue-600/90">
                <Code className="h-4 w-4 mr-2" />
                Developer Platform
              </Badge>
              <span className="text-sm text-gray-600 mr-4">🚀 Now Available</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-primary bg-clip-text text-transparent">
              Build with onSAT APIs
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed">
              Integrate real-time vehicle tracking data into your applications using the onSAT Live Data API. 
              Access live GPS coordinates, vehicle status, speed, ignition data, and more for comprehensive fleet management solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                onClick={() => setIsZohoFormOpen(true)}
                className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Rocket className="mr-2 h-5 w-5" />
                Get API Access
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Book className="mr-2 h-5 w-5" />
                View Documentation
              </Button>
            </div>
          </div>

          {/* Enhanced API Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 fade-in-section">
            {[
              { value: "2 min", label: "Update Frequency", icon: <Clock className="h-6 w-6" /> },
              { value: "JSON", label: "Response Format", icon: <Code className="h-6 w-6" /> },
              { value: "Live", label: "Real-time Data", icon: <Zap className="h-6 w-6" /> },
              { value: "24/7", label: "API Access", icon: <Shield className="h-6 w-6" /> }
            ].map((stat, index) => (
              <Card key={index} className="text-center border-0 shadow-lg bg-white/70 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-3 text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enhanced Authentication Section */}
          <div className="fade-in-section">
            <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-50 to-indigo-50 mb-20 overflow-hidden">
              <CardContent className="p-10">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Shield className="h-10 w-10 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-6">Authentication & Access</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="font-bold text-gray-900 mb-4 text-lg flex items-center">
                          <Key className="h-5 w-5 mr-2 text-primary" />
                          Account Requirements
                        </h4>
                        <div className="space-y-3 text-gray-700">
                          {[
                            "Company User or Sub-Account level access",
                            "Valid onSAT username and password",
                            "Company must be associated with your account",
                            "Admin/Reseller accounts not supported"
                          ].map((req, idx) => (
                            <div key={idx} className="flex items-center">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                              <span>{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-bold text-gray-900 mb-4 text-lg flex items-center">
                          <Globe className="h-5 w-5 mr-2 text-primary" />
                          Portal Access
                        </h4>
                        <p className="text-gray-700 mb-4">
                          Partner login portal for account management and API key generation:
                        </p>
                        <a 
                          href="http://portal.myonsat.com/jsp/zuoix_login.jsp"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg"
                        >
                          <Globe className="h-4 w-4 mr-2" />
                          Access Portal
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced API Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-section">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive API Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to build powerful fleet management applications with enterprise-grade reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 fade-in-section">
            {apiFeatures.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group hover:scale-105 bg-gradient-to-br from-white to-gray-50">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary/20 transition-colors">
                      {feature.icon}
                    </div>
                    <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200">
                      {feature.highlight}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced API Documentation */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-section">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              API Documentation & Examples
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete documentation with interactive code examples and comprehensive testing tools.
            </p>
          </div>

          <div className="fade-in-section">
            <Tabs defaultValue="endpoints" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-white shadow-lg rounded-xl p-2">
                <TabsTrigger value="endpoints" className="rounded-lg font-semibold">API Endpoints</TabsTrigger>
                <TabsTrigger value="examples" className="rounded-lg font-semibold">Code Examples</TabsTrigger>
                <TabsTrigger value="webhooks" className="rounded-lg font-semibold">Data Fields</TabsTrigger>
              </TabsList>

              <TabsContent value="endpoints">
                <div className="space-y-6">
                  {endpoints.map((endpoint, index) => (
                    <Card key={index} className="border-0 shadow-lg bg-white">
                      <CardContent className="p-8">
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center gap-4 flex-1">
                            <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200 text-sm font-semibold px-3 py-1">
                              {endpoint.method}
                            </Badge>
                            <div className="bg-gray-50 px-4 py-3 rounded-lg border flex-1 min-w-0">
                              <code className="text-sm font-mono text-gray-800 break-all">
                                {endpoint.endpoint}
                              </code>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(endpoint.endpoint, 'endpoint')}
                              className="shrink-0"
                            >
                              {copiedCode === 'endpoint' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="text-gray-700 font-medium">{endpoint.description}</p>
                          <p className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                            <strong>Returns:</strong> {endpoint.response}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="examples">
                <Tabs defaultValue="javascript" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6 bg-white shadow-md rounded-lg">
                    <TabsTrigger value="javascript" className="font-semibold">JavaScript</TabsTrigger>
                    <TabsTrigger value="python" className="font-semibold">Python</TabsTrigger>
                    <TabsTrigger value="curl" className="font-semibold">cURL</TabsTrigger>
                  </TabsList>

                  {Object.entries(codeExamples).map(([lang, code]) => (
                    <TabsContent key={lang} value={lang}>
                      <Card className="border-0 shadow-lg bg-white overflow-hidden">
                        <CardHeader className="bg-gray-900 text-white flex flex-row items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Code className="h-5 w-5" />
                            <span className="font-semibold capitalize">{lang} Example</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(code, lang)}
                            className="text-white hover:bg-white/10"
                          >
                            {copiedCode === lang ? (
                              <>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 mr-2" />
                                Copy Code
                              </>
                            )}
                          </Button>
                        </CardHeader>
                        <CardContent className="p-0">
                          <pre className="bg-gray-900 text-gray-100 p-6 overflow-x-auto text-sm leading-relaxed">
                            <code>{code}</code>
                          </pre>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  ))}
                </Tabs>
              </TabsContent>

              <TabsContent value="webhooks">
                <div className="space-y-6">
                  <div className="mb-8 fade-in-section">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Data Fields</h3>
                    <p className="text-gray-600">Key data fields returned by the onSAT Live Data API in the VehicleData array:</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {vehicleDataFields.map((field, index) => (
                      <Card key={index} className="border-0 shadow-lg bg-white hover:shadow-xl transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <code className="bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-2 rounded-lg text-sm font-mono text-gray-800 font-semibold">
                                  {field.field}
                                </code>
                                <Badge variant="outline" className="text-xs font-semibold">
                                  {field.type}
                                </Badge>
                              </div>
                              <p className="text-gray-600 text-sm mb-3">{field.description}</p>
                              {field.example && (
                                <div className="bg-blue-50 p-2 rounded text-xs">
                                  <span className="text-blue-600 font-semibold">Example: </span>
                                  <code className="text-blue-800">{field.example}</code>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 mt-8">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-xl">
                          <Zap className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-blue-900 mb-2 text-lg">API Call Frequency</h4>
                          <p className="text-blue-800">
                            <strong>Recommended frequency:</strong> 120 seconds (2 minutes) per call to prevent rate limiting and ensure consistent service availability.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Enhanced Integration Guides */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-section">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Integration Guides
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Step-by-step guides for common integration scenarios with difficulty ratings and technology stacks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 fade-in-section">
            {integrationGuides.map((guide, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group hover:scale-105 bg-gradient-to-br from-white to-gray-50">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary/20 transition-colors">
                      {guide.icon}
                    </div>
                    <Badge 
                      className={`font-semibold ${
                        guide.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                        guide.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}
                    >
                      {guide.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{guide.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6 leading-relaxed">{guide.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {guide.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Book className="mr-2 h-4 w-4" />
                    View Guide
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Developer Tools */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-section">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Developer Tools & Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to build, test, and deploy your applications with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in-section">
            {developerTools.map((tool, index) => (
              <Card key={index} className="border-0 shadow-lg text-center hover:shadow-2xl transition-all duration-500 group hover:scale-105 bg-white">
                <CardContent className="p-10">
                  <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                    {tool.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">{tool.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{tool.description}</p>
                  <div className="space-y-2 mb-6">
                    {tool.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-center text-sm text-gray-500">
                        <Star className="h-3 w-3 mr-2 text-yellow-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                    Access Tool
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary via-blue-600 to-indigo-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="20" height="20" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"%3E%3Cpath d="M 20 0 L 0 0 0 20" fill="none" stroke="white" stroke-width="0.5" opacity="0.1"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100%25" height="100%25" fill="url(%23grid)" /%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 fade-in-section">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
            Start Building Today
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed">
            Get instant access to our APIs and start integrating fleet management data into your applications within minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setIsZohoFormOpen(true)}
              className="bg-white text-primary hover:bg-gray-100 px-10 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <Key className="mr-2 h-5 w-5" />
              Get API Key
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-10 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <Users className="mr-2 h-5 w-5" />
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
