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
      title: "Live Vehicle Data API",
      description: "Access real-time vehicle location, status, GPS data, and telemetry information for your entire fleet."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Company-Based Access",
      description: "Secure authentication with username/password credentials and company-specific data access control."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Real-time Updates",
      description: "Get live updates every 2 minutes with current vehicle positions, speed, ignition status, and more."
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Multiple Languages",
      description: "Complete code examples in Python, JavaScript, PHP, and cURL for easy integration."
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
      description: "Name identifier of the vehicle"
    },
    {
      field: "Latitude / Longitude",
      type: "String",
      description: "Current GPS coordinates of the vehicle"
    },
    {
      field: "GPS",
      type: "String",
      description: "GPS status - 'ON' or 'OFF'"
    },
    {
      field: "Status",
      type: "String",
      description: "Current vehicle status - 'STOP', 'MOVING', etc."
    },
    {
      field: "Speed",
      type: "String",
      description: "Current speed of the vehicle"
    },
    {
      field: "IGN",
      type: "String",
      description: "Ignition status - 'ON' or 'OFF'"
    },
    {
      field: "Power",
      type: "String",
      description: "Power status - 'ON' or 'OFF'"
    },
    {
      field: "battery_percentage",
      type: "Number",
      description: "Device battery percentage (0-100)"
    },
    {
      field: "Location",
      type: "String",
      description: "Last known location name"
    },
    {
      field: "Datetime",
      type: "String",
      description: "Timestamp of the data record"
    }
  ];

  const integrationGuides = [
    {
      title: "Fleet Management System Integration",
      description: "Integrate onSAT live vehicle data into your existing fleet management platform",
      technologies: ["HTTP GET Requests", "JSON Processing", "Database Storage"]
    },
    {
      title: "Mobile Application Development",
      description: "Build mobile apps that display real-time vehicle tracking and status",
      technologies: ["React Native", "Flutter", "Native iOS/Android"]
    },
    {
      title: "Business Intelligence Integration",
      description: "Import vehicle data into BI tools for analytics and reporting",
      technologies: ["Scheduled Data Import", "Power BI", "Tableau Connectors"]
    },
    {
      title: "Custom Dashboard Development",
      description: "Create custom web dashboards with live vehicle tracking",
      technologies: ["JavaScript", "Real-time Updates", "Map Integration"]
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
              Integrate real-time vehicle tracking data into your applications using the onSAT Live Data API. Access live GPS coordinates, vehicle status, speed, ignition data, and more for comprehensive fleet management solutions.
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
              <div className="text-3xl font-bold text-primary mb-2">2 min</div>
              <div className="text-gray-600">Update Frequency</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">JSON</div>
              <div className="text-gray-600">Response Format</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Live</div>
              <div className="text-gray-600">Real-time Data</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">API Access</div>
            </div>
          </div>

          {/* Authentication Section */}
          <Card className="border-0 shadow-lg bg-blue-50 mb-16">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <Shield className="h-8 w-8 text-primary mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Authentication & Access</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Account Requirements</h4>
                      <ul className="text-gray-700 space-y-1 text-sm">
                        <li>• Company User or Sub-Account level access</li>
                        <li>• Valid onSAT username and password</li>
                        <li>• Company must be associated with your account</li>
                        <li>• Admin/Reseller accounts not supported</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Portal Access</h4>
                      <p className="text-gray-700 text-sm mb-2">
                        Partner login portal for account management:
                      </p>
                      <a 
                        href="http://portal.myonsat.com/jsp/zuoix_login.jsp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 text-sm font-medium"
                      >
                        portal.myonsat.com/jsp/zuoix_login.jsp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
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
              <TabsTrigger value="webhooks">Data Fields</TabsTrigger>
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
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Vehicle Data Fields</h3>
                  <p className="text-gray-600 text-sm">Key data fields returned by the onSAT Live Data API in the VehicleData array:</p>
                </div>
                {vehicleDataFields.map((field, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800">
                              {field.field}
                            </code>
                            <Badge variant="outline" className="text-xs">
                              {field.type}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm">{field.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Card className="border-0 shadow-lg bg-blue-50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-1">API Call Frequency</h4>
                        <p className="text-blue-800 text-sm">
                          Recommended frequency: 120 seconds (2 minutes) per call to prevent rate limiting and ensure consistent service availability.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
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