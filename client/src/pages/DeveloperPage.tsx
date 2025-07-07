import { Code, Book, Database, Zap, Shield, GitBranch, Terminal, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { DeveloperForm } from '@/components/ui/developer-form';
import { IntegrationGuideDialog, IntegrationGuideData } from '@/components/ui/integration-guide-dialog';
import { ApiTestingConsole } from '@/components/ui/api-testing-console';

export default function DeveloperPage() {
  const [isDeveloperFormOpen, setIsDeveloperFormOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<IntegrationGuideData | null>(null);
  const [isGuideDialogOpen, setIsGuideDialogOpen] = useState(false);
  const [isApiConsoleOpen, setIsApiConsoleOpen] = useState(false);

  const openGuideDialog = (guideId: string) => {
    const guide = detailedGuides.find(g => g.id === guideId);
    if (guide) {
      setSelectedGuide(guide);
      setIsGuideDialogOpen(true);
    }
  };

  const apiFeatures = [
    {
      icon: <Database className="h-8 w-8 text-primary" />,
      title: "Live Vehicle Data API",
      description: "Access real-time vehicle location, status, GPS data, and telemetry information with token-based authentication."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Driver Behavior Analytics",
      description: "Retrieve comprehensive driver behavior data including harsh braking, acceleration, and speeding events."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Fuel Management Data",
      description: "Monitor fuel consumption, efficiency metrics, and fuel tank levels across your fleet."
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Token-Based Security",
      description: "Secure two-step authentication with access tokens and company-specific data isolation."
    }
  ];

  const endpoints = [
    {
      method: "POST",
      endpoint: "13.245.46.90/webservice?token=generateAccessToken",
      description: "Generate authentication token for API access",
      response: "JSON object with access_token for subsequent requests"
    },
    {
      method: "POST", 
      endpoint: "13.245.46.90/webservice?token=getTokenBaseLiveData&ProjectId=37",
      description: "Retrieve live vehicle data using access token",
      response: "JSON object with real-time vehicle tracking information"
    },
    {
      method: "POST",
      endpoint: "13.245.46.90/webservice?token=getDriverBehavior&ProjectId=37", 
      description: "Get driver behavior analytics for specified date range",
      response: "JSON object with driver behavior events and metrics"
    },
    {
      method: "POST",
      endpoint: "13.245.46.90/webservice?token=getFuelData&ProjectId=37",
      description: "Retrieve fuel consumption and management data",
      response: "JSON object with fuel metrics and consumption data"
    }
  ];

  const codeExamples = {
    javascript: `// onSAT Token-Based API - JavaScript/Node.js
const fetch = require('node-fetch');

class OnSATAPI {
  constructor() {
    this.baseUrl = 'http://13.245.46.90/webservice';
    this.accessToken = null;
  }

  async generateAccessToken(username, password) {
    const response = await fetch(\`\${this.baseUrl}?token=generateAccessToken\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        password: password
      })
    });

    const data = await response.json();
    if (data.access_token) {
      this.accessToken = data.access_token;
      return data.access_token;
    }
    throw new Error('Failed to generate access token');
  }

  async getLiveVehicleData(companyName, vehicleNos, imeiNos) {
    if (!this.accessToken) {
      throw new Error('Access token required. Call generateAccessToken first.');
    }

    const response = await fetch(\`\${this.baseUrl}?token=getTokenBaseLiveData&ProjectId=37\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-code': this.accessToken
      },
      body: JSON.stringify({
        company_names: companyName,
        vehicle_nos: vehicleNos,
        imei_nos: imeiNos,
        format: 'json'
      })
    });

    return await response.json();
  }

  async getDriverBehavior(companyName, vehicleNos, imeiNos, startDate, endDate) {
    if (!this.accessToken) {
      throw new Error('Access token required. Call generateAccessToken first.');
    }

    const response = await fetch(\`\${this.baseUrl}?token=getDriverBehavior&ProjectId=37\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-code': this.accessToken
      },
      body: JSON.stringify({
        company_names: companyName,
        vehicle_nos: vehicleNos,
        imei_nos: imeiNos,
        start_date: startDate,
        end_date: endDate,
        format: 'json'
      })
    });

    return await response.json();
  }

  async getFuelData(companyName, vehicleNos, imeiNos, startDate, endDate) {
    if (!this.accessToken) {
      throw new Error('Access token required. Call generateAccessToken first.');
    }

    const response = await fetch(\`\${this.baseUrl}?token=getFuelData&ProjectId=37\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-code': this.accessToken
      },
      body: JSON.stringify({
        company_names: companyName,
        vehicle_nos: vehicleNos,
        imei_nos: imeiNos,
        start_date: startDate,
        end_date: endDate,
        format: 'json'
      })
    });

    return await response.json();
  }
}

// Usage example
async function main() {
  const api = new OnSATAPI();
  
  try {
    // Step 1: Generate access token
    await api.generateAccessToken('demo@myonsat.com', 'Demo123*');
    
    // Step 2: Get live vehicle data
    const liveData = await api.getLiveVehicleData(
      'onSATDemo',
      'SW 557 BL,KIA SORENTO | SW 556 BL',
      '8603050576375240,860305057616590'
    );
    console.log('Live Vehicle Data:', liveData);
    
    // Step 3: Get driver behavior (today's date)
    const today = new Date().toISOString().split('T')[0];
    const driverData = await api.getDriverBehavior(
      'onSATDemo',
      'SW 557 BL,KIA SORENTO | SW 556 BL',
      '8603050576375240,860305057616590',
      today,
      today
    );
    console.log('Driver Behavior:', driverData);
    
    // Step 4: Get fuel data
    const fuelData = await api.getFuelData(
      'onSATDemo',
      'SW 557 BL,KIA SORENTO | SW 556 BL',
      '8603050576375240,860305057616590',
      today,
      today
    );
    console.log('Fuel Data:', fuelData);
    
  } catch (error) {
    console.error('API Error:', error.message);
  }
}

main();`,
    python: `# onSAT Token-Based API - Python
import requests
import json
from datetime import datetime

class OnSATAPI:
    def __init__(self):
        self.base_url = 'http://13.245.46.90/webservice'
        self.access_token = None
    
    def generate_access_token(self, username, password):
        """Generate access token for API authentication"""
        url = f"{self.base_url}?token=generateAccessToken"
        
        payload = {
            "username": username,
            "password": password
        }
        
        headers = {
            'Content-Type': 'application/json'
        }
        
        try:
            response = requests.post(url, json=payload, headers=headers, timeout=30)
            response.raise_for_status()
            
            data = response.json()
            if 'access_token' in data:
                self.access_token = data['access_token']
                return data['access_token']
            else:
                raise Exception("Failed to generate access token")
                
        except requests.exceptions.RequestException as e:
            raise Exception(f"Token generation failed: {str(e)}")
    
    def get_live_vehicle_data(self, company_name, vehicle_nos, imei_nos):
        """Get live vehicle data using access token"""
        if not self.access_token:
            raise Exception("Access token required. Call generate_access_token first.")
        
        url = f"{self.base_url}?token=getTokenBaseLiveData&ProjectId=37"
        
        payload = {
            "company_names": company_name,
            "vehicle_nos": vehicle_nos,
            "imei_nos": imei_nos,
            "format": "json"
        }
        
        headers = {
            'Content-Type': 'application/json',
            'auth-code': self.access_token
        }
        
        try:
            response = requests.post(url, json=payload, headers=headers, timeout=30)
            response.raise_for_status()
            return response.json()
            
        except requests.exceptions.RequestException as e:
            raise Exception(f"Live data request failed: {str(e)}")
    
    def get_driver_behavior(self, company_name, vehicle_nos, imei_nos, start_date, end_date):
        """Get driver behavior data for date range"""
        if not self.access_token:
            raise Exception("Access token required. Call generate_access_token first.")
        
        url = f"{self.base_url}?token=getDriverBehavior&ProjectId=37"
        
        payload = {
            "company_names": company_name,
            "vehicle_nos": vehicle_nos,
            "imei_nos": imei_nos,
            "start_date": start_date,
            "end_date": end_date,
            "format": "json"
        }
        
        headers = {
            'Content-Type': 'application/json',
            'auth-code': self.access_token
        }
        
        try:
            response = requests.post(url, json=payload, headers=headers, timeout=30)
            response.raise_for_status()
            return response.json()
            
        except requests.exceptions.RequestException as e:
            raise Exception(f"Driver behavior request failed: {str(e)}")
    
    def get_fuel_data(self, company_name, vehicle_nos, imei_nos, start_date, end_date):
        """Get fuel management data for date range"""
        if not self.access_token:
            raise Exception("Access token required. Call generate_access_token first.")
        
        url = f"{self.base_url}?token=getFuelData&ProjectId=37"
        
        payload = {
            "company_names": company_name,
            "vehicle_nos": vehicle_nos,
            "imei_nos": imei_nos,
            "start_date": start_date,
            "end_date": end_date,
            "format": "json"
        }
        
        headers = {
            'Content-Type': 'application/json',
            'auth-code': self.access_token
        }
        
        try:
            response = requests.post(url, json=payload, headers=headers, timeout=30)
            response.raise_for_status()
            return response.json()
            
        except requests.exceptions.RequestException as e:
            raise Exception(f"Fuel data request failed: {str(e)}")

# Usage example
if __name__ == "__main__":
    api = OnSATAPI()
    
    try:
        # Step 1: Generate access token
        print("Generating access token...")
        token = api.generate_access_token('demo@myonsat.com', 'Demo123*')
        print(f"Access token generated successfully")
        
        # Step 2: Get live vehicle data
        print("Fetching live vehicle data...")
        live_data = api.get_live_vehicle_data(
            'onSATDemo',
            'SW 557 BL,KIA SORENTO | SW 556 BL',
            '8603050576375240,860305057616590'
        )
        print("Live Vehicle Data:", json.dumps(live_data, indent=2))
        
        # Step 3: Get driver behavior (today's date)
        today = datetime.now().strftime('%Y-%m-%d')
        print(f"Fetching driver behavior data for {today}...")
        driver_data = api.get_driver_behavior(
            'onSATDemo',
            'SW 557 BL,KIA SORENTO | SW 556 BL',
            '8603050576375240,860305057616590',
            today,
            today
        )
        print("Driver Behavior Data:", json.dumps(driver_data, indent=2))
        
        # Step 4: Get fuel data
        print(f"Fetching fuel data for {today}...")
        fuel_data = api.get_fuel_data(
            'onSATDemo',
            'SW 557 BL,KIA SORENTO | SW 556 BL',
            '8603050576375240,860305057616590',
            today,
            today
        )
        print("Fuel Data:", json.dumps(fuel_data, indent=2))
        
    except Exception as e:
        print(f"API Error: {str(e)}")`,
    curl: `# onSAT Token-Based API - cURL Commands

# Step 1: Generate Access Token
curl -X POST 'http://13.245.46.90/webservice?token=generateAccessToken' \\
  -H 'Content-Type: application/json' \\
  -d '{"username": "demo@myonsat.com", "password": "Demo123*"}'

# Save the access_token from response for next steps

# Step 2: Get Live Vehicle Data
curl -X POST 'http://13.245.46.90/webservice?token=getTokenBaseLiveData&ProjectId=37' \\
  -H 'auth-code: YOUR_ACCESS_TOKEN_HERE' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "company_names": "onSATDemo",
    "vehicle_nos": "SW 557 BL,KIA SORENTO | SW 556 BL",
    "imei_nos": "8603050576375240,860305057616590",
    "format": "json"
  }'

# Step 3: Get Driver Behavior Data
curl -X POST 'http://13.245.46.90/webservice?token=getDriverBehavior&ProjectId=37' \\
  -H 'auth-code: YOUR_ACCESS_TOKEN_HERE' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "company_names": "onSATDemo",
    "vehicle_nos": "SW 557 BL,KIA SORENTO | SW 556 BL",
    "imei_nos": "8603050576375240,860305057616590",
    "start_date": "2025-07-03",
    "end_date": "2025-07-03",
    "format": "json"
  }'

# Step 4: Get Fuel Management Data
curl -X POST 'http://13.245.46.90/webservice?token=getFuelData&ProjectId=37' \\
  -H 'auth-code: YOUR_ACCESS_TOKEN_HERE' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "company_names": "onSATDemo",
    "vehicle_nos": "SW 557 BL,KIA SORENTO | SW 556 BL",
    "imei_nos": "8603050576375240,860305057616590",
    "start_date": "2025-07-03",
    "end_date": "2025-07-03",
    "format": "json"
  }'

# Important: Replace YOUR_ACCESS_TOKEN_HERE with actual token from Step 1
# Adjust dates as needed for historical data queries`,
    php: `<?php
// onSAT Token-Based API - PHP Class

class OnSATAPI {
    private $baseUrl = 'http://13.245.46.90/webservice';
    private $accessToken = null;
    
    public function generateAccessToken($username, $password) {
        $url = $this->baseUrl . '?token=generateAccessToken';
        
        $data = json_encode([
            'username' => $username,
            'password' => $password
        ]);
        
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'Content-Length: ' . strlen($data)
        ]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        
        if (curl_errno($ch)) {
            throw new Exception('cURL Error: ' . curl_error($ch));
        }
        
        curl_close($ch);
        
        if ($httpCode !== 200) {
            throw new Exception("HTTP Error: Status Code $httpCode");
        }
        
        $responseData = json_decode($response, true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception('Invalid JSON response');
        }
        
        if (!isset($responseData['access_token'])) {
            throw new Exception('Access token not found in response');
        }
        
        $this->accessToken = $responseData['access_token'];
        return $this->accessToken;
    }
    
    public function getLiveVehicleData($companyName, $vehicleNos, $imeiNos) {
        if (!$this->accessToken) {
            throw new Exception('Access token required. Call generateAccessToken first.');
        }
        
        $url = $this->baseUrl . '?token=getTokenBaseLiveData&ProjectId=37';
        
        $data = json_encode([
            'company_names' => $companyName,
            'vehicle_nos' => $vehicleNos,
            'imei_nos' => $imeiNos,
            'format' => 'json'
        ]);
        
        return $this->makeRequest($url, $data);
    }
    
    public function getDriverBehavior($companyName, $vehicleNos, $imeiNos, $startDate, $endDate) {
        if (!$this->accessToken) {
            throw new Exception('Access token required. Call generateAccessToken first.');
        }
        
        $url = $this->baseUrl . '?token=getDriverBehavior&ProjectId=37';
        
        $data = json_encode([
            'company_names' => $companyName,
            'vehicle_nos' => $vehicleNos,
            'imei_nos' => $imeiNos,
            'start_date' => $startDate,
            'end_date' => $endDate,
            'format' => 'json'
        ]);
        
        return $this->makeRequest($url, $data);
    }
    
    public function getFuelData($companyName, $vehicleNos, $imeiNos, $startDate, $endDate) {
        if (!$this->accessToken) {
            throw new Exception('Access token required. Call generateAccessToken first.');
        }
        
        $url = $this->baseUrl . '?token=getFuelData&ProjectId=37';
        
        $data = json_encode([
            'company_names' => $companyName,
            'vehicle_nos' => $vehicleNos,
            'imei_nos' => $imeiNos,
            'start_date' => $startDate,
            'end_date' => $endDate,
            'format' => 'json'
        ]);
        
        return $this->makeRequest($url, $data);
    }
    
    private function makeRequest($url, $data) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'auth-code: ' . $this->accessToken,
            'Content-Length: ' . strlen($data)
        ]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        
        if (curl_errno($ch)) {
            throw new Exception('cURL Error: ' . curl_error($ch));
        }
        
        curl_close($ch);
        
        if ($httpCode !== 200) {
            throw new Exception("HTTP Error: Status Code $httpCode - Response: $response");
        }
        
        $responseData = json_decode($response, true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception('Invalid JSON response: ' . $response);
        }
        
        return $responseData;
    }
}

// Usage Example
try {
    $api = new OnSATAPI();
    
    // Step 1: Generate access token
    echo "Generating access token...\\n";
    $token = $api->generateAccessToken('demo@myonsat.com', 'Demo123*');
    echo "Access token generated successfully\\n";
    
    // Step 2: Get live vehicle data
    echo "Fetching live vehicle data...\\n";
    $liveData = $api->getLiveVehicleData(
        'onSATDemo',
        'SW 557 BL,KIA SORENTO | SW 556 BL',
        '8603050576375240,860305057616590'
    );
    echo "Live Vehicle Data: " . json_encode($liveData, JSON_PRETTY_PRINT) . "\\n";
    
    // Step 3: Get driver behavior (today's date)
    $today = date('Y-m-d');
    echo "Fetching driver behavior data for $today...\\n";
    $driverData = $api->getDriverBehavior(
        'onSATDemo',
        'SW 557 BL,KIA SORENTO | SW 556 BL',
        '8603050576375240,860305057616590',
        $today,
        $today
    );
    echo "Driver Behavior Data: " . json_encode($driverData, JSON_PRETTY_PRINT) . "\\n";
    
    // Step 4: Get fuel data
    echo "Fetching fuel data for $today...\\n";
    $fuelData = $api->getFuelData(
        'onSATDemo',
        'SW 557 BL,KIA SORENTO | SW 556 BL',
        '8603050576375240,860305057616590',
        $today,
        $today
    );
    echo "Fuel Data: " . json_encode($fuelData, JSON_PRETTY_PRINT) . "\\n";
    
} catch (Exception $e) {
    echo "API Error: " . $e->getMessage() . "\\n";
}
?>`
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

  const detailedGuides: IntegrationGuideData[] = [
    {
      id: "fleet-management",
      title: "Fleet Management System Integration",
      description: "Integrate onSAT live vehicle data into your existing fleet management platform",
      technologies: ["HTTP GET Requests", "JSON Processing", "Database Storage", "Cron Jobs"],
      overview: "This guide walks you through integrating onSAT's live vehicle data into your existing fleet management system. You'll learn how to fetch data, process it, store it in your database, and set up automated data synchronization.",
      prerequisites: [
        "Valid onSAT account with Company User or Sub-Account access",
        "Database setup (MySQL, PostgreSQL, or similar)",
        "Server environment capable of making HTTP requests",
        "Basic understanding of JSON data processing",
        "Cron job or task scheduler access"
      ],
      steps: [
        {
          title: "Set Up Authentication",
          description: "Configure your server with onSAT credentials and test the connection",
          code: `const ONSAT_CONFIG = {
  serverIp: process.env.ONSAT_SERVER_IP,
  username: process.env.ONSAT_USERNAME,
  password: process.env.ONSAT_PASSWORD,
  company: process.env.ONSAT_COMPANY,
  apiUrl: function() {
    return \`http://\${this.serverIp}/webservice?token=getLiveData&user=\${this.username}&pass=\${this.password}&company=\${this.company}&format=json\`;
  }
};`,
          language: "JavaScript"
        },
        {
          title: "Create Database Schema",
          description: "Set up tables to store vehicle data with proper indexing for performance",
          code: `CREATE TABLE vehicles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  vehicle_name VARCHAR(100) NOT NULL,
  vehicle_no VARCHAR(50) NOT NULL,
  company VARCHAR(100) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  gps_status ENUM('ON', 'OFF'),
  status VARCHAR(50),
  speed DECIMAL(5, 2),
  location TEXT,
  ignition_status ENUM('ON', 'OFF'),
  power_status ENUM('ON', 'OFF'),
  battery_percentage INT,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_vehicle_no (vehicle_no),
  INDEX idx_company (company),
  INDEX idx_last_updated (last_updated)
);`,
          language: "SQL"
        },
        {
          title: "Implement Data Fetching",
          description: "Create a robust data fetching function with error handling and retry logic",
          code: `async function fetchVehicleData() {
  const maxRetries = 3;
  let attempt = 0;
  
  while (attempt < maxRetries) {
    try {
      const response = await fetch(ONSAT_CONFIG.apiUrl(), {
        timeout: 15000,
        headers: {
          'User-Agent': 'FleetManagement/1.0'
        }
      });
      
      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }
      
      const data = await response.json();
      return data.root.VehicleData || [];
      
    } catch (error) {
      attempt++;
      console.error(\`Attempt \${attempt} failed:\`, error.message);
      
      if (attempt === maxRetries) {
        throw new Error(\`Failed to fetch data after \${maxRetries} attempts\`);
      }
      
      // Wait before retrying (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
    }
  }
}`,
          language: "JavaScript"
        },
        {
          title: "Process and Store Data",
          description: "Transform the API response and insert into your database with duplicate handling",
          code: `async function processAndStoreData(vehicleData) {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    await connection.beginTransaction();
    
    for (const vehicle of vehicleData) {
      const query = \`
        INSERT INTO vehicles (
          vehicle_name, vehicle_no, company, latitude, longitude,
          gps_status, status, speed, location, ignition_status,
          power_status, battery_percentage
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          latitude = VALUES(latitude),
          longitude = VALUES(longitude),
          gps_status = VALUES(gps_status),
          status = VALUES(status),
          speed = VALUES(speed),
          location = VALUES(location),
          ignition_status = VALUES(ignition_status),
          power_status = VALUES(power_status),
          battery_percentage = VALUES(battery_percentage),
          last_updated = CURRENT_TIMESTAMP
      \`;
      
      await connection.execute(query, [
        vehicle.Vehicle_Name,
        vehicle.Vehicle_No,
        vehicle.Company,
        parseFloat(vehicle.Latitude) || null,
        parseFloat(vehicle.Longitude) || null,
        vehicle.GPS,
        vehicle.Status,
        parseFloat(vehicle.Speed) || null,
        vehicle.Location,
        vehicle.IGN,
        vehicle.Power,
        parseInt(vehicle.battery_percentage) || null
      ]);
    }
    
    await connection.commit();
    console.log(\`Successfully updated \${vehicleData.length} vehicles\`);
    
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }
}`,
          language: "JavaScript"
        },
        {
          title: "Set Up Automated Sync",
          description: "Configure cron job for regular data synchronization every 2 minutes",
          code: `# Add to crontab (crontab -e)
# Sync onSAT data every 2 minutes
*/2 * * * * /usr/bin/node /path/to/your/sync-script.js >> /var/log/onsat-sync.log 2>&1

# Sync script (sync-script.js)
const { fetchVehicleData, processAndStoreData } = require('./fleet-integration');

async function syncData() {
  try {
    console.log(\`[\${new Date().toISOString()}] Starting data sync...\`);
    
    const vehicleData = await fetchVehicleData();
    await processAndStoreData(vehicleData);
    
    console.log(\`[\${new Date().toISOString()}] Data sync completed successfully\`);
  } catch (error) {
    console.error(\`[\${new Date().toISOString()}] Data sync failed:\`, error.message);
    
    // Optional: Send alert notification
    // await sendAlertNotification(error);
  }
}

syncData();`,
          language: "JavaScript"
        }
      ],
      codeExamples: [
        {
          title: "Complete Fleet Integration Class",
          language: "JavaScript",
          code: `class FleetIntegration {
  constructor(config) {
    this.config = config;
    this.db = null;
  }
  
  async initialize() {
    this.db = await mysql.createConnection(this.config.database);
  }
  
  async syncVehicles() {
    try {
      const vehicles = await this.fetchVehicleData();
      await this.updateDatabase(vehicles);
      await this.notifyUpdates(vehicles);
    } catch (error) {
      await this.handleError(error);
    }
  }
  
  async getFleetStatus(companyId) {
    const query = \`
      SELECT 
        COUNT(*) as total_vehicles,
        SUM(CASE WHEN status = 'MOVING' THEN 1 ELSE 0 END) as moving,
        SUM(CASE WHEN status = 'STOP' THEN 1 ELSE 0 END) as stopped,
        SUM(CASE WHEN gps_status = 'OFF' THEN 1 ELSE 0 END) as gps_offline,
        AVG(battery_percentage) as avg_battery
      FROM vehicles 
      WHERE company = ? AND last_updated > DATE_SUB(NOW(), INTERVAL 5 MINUTE)
    \`;
    
    const [results] = await this.db.execute(query, [companyId]);
    return results[0];
  }
}`,
          description: "A complete class implementation for fleet management integration with status monitoring and error handling."
        },
        {
          title: "Real-time Event Processing",
          language: "JavaScript", 
          code: `class VehicleEventProcessor {
  constructor() {
    this.eventHandlers = new Map();
    this.vehicleStates = new Map();
  }
  
  registerEventHandler(eventType, handler) {
    if (!this.eventHandlers.has(eventType)) {
      this.eventHandlers.set(eventType, []);
    }
    this.eventHandlers.get(eventType).push(handler);
  }
  
  async processVehicleUpdate(vehicle) {
    const previousState = this.vehicleStates.get(vehicle.Vehicle_No);
    this.vehicleStates.set(vehicle.Vehicle_No, vehicle);
    
    if (previousState) {
      await this.detectEvents(vehicle, previousState);
    }
  }
  
  async detectEvents(current, previous) {
    // Ignition events
    if (current.IGN !== previous.IGN) {
      await this.triggerEvent('ignition_change', {
        vehicle: current.Vehicle_No,
        status: current.IGN,
        location: current.Location,
        timestamp: new Date()
      });
    }
    
    // Movement detection
    if (current.Status !== previous.Status) {
      await this.triggerEvent('movement_change', {
        vehicle: current.Vehicle_No,
        from: previous.Status,
        to: current.Status,
        location: current.Location
      });
    }
    
    // Geofence check (example)
    await this.checkGeofences(current);
  }
}`,
          description: "Event-driven processing system for real-time vehicle state changes and alerts."
        }
      ],
      tips: [
        "Implement exponential backoff for API retries to handle temporary network issues",
        "Use database transactions when updating multiple vehicle records to ensure data consistency",
        "Set up monitoring alerts for API failures or data inconsistencies",
        "Cache vehicle data locally to provide service during API downtime",
        "Implement data validation to handle malformed API responses gracefully",
        "Use connection pooling for database operations to improve performance",
        "Consider implementing webhooks for real-time notifications instead of polling",
        "Set up log rotation for sync logs to prevent disk space issues",
        "Use environment variables for sensitive configuration data",
        "Implement rate limiting to respect API usage guidelines"
      ],
      troubleshooting: [
        {
          issue: "API returns 'No Company Found' error",
          solution: "Verify that your account has the correct company association and that you're using Company User or Sub-Account credentials, not Admin/Reseller accounts."
        },
        {
          issue: "Data sync stops working intermittently",
          solution: "Implement proper error handling with retry logic and exponential backoff. Check for network connectivity issues and API rate limits."
        },
        {
          issue: "Database performance degrades over time",
          solution: "Ensure proper indexing on frequently queried columns (vehicle_no, company, last_updated). Consider partitioning large tables by date."
        },
        {
          issue: "Duplicate vehicle records in database",
          solution: "Use UPSERT operations (INSERT...ON DUPLICATE KEY UPDATE) and ensure unique constraints on vehicle_no + company combination."
        },
        {
          issue: "GPS coordinates appear incorrect",
          solution: "Validate latitude/longitude ranges (-90 to 90 for lat, -180 to 180 for lng) and handle null/empty coordinate values appropriately."
        }
      ]
    },
    {
      id: "mobile-app",
      title: "Mobile Application Development",
      description: "Build mobile apps that display real-time vehicle tracking and status",
      technologies: ["React Native", "Flutter", "Native iOS/Android", "WebSocket", "Push Notifications"],
      overview: "Create cross-platform mobile applications that provide real-time vehicle tracking, status monitoring, and fleet management capabilities. This guide covers both React Native and Flutter implementations with offline support and push notifications.",
      prerequisites: [
        "Mobile development environment (React Native CLI or Flutter SDK)",
        "Valid onSAT API credentials",
        "Firebase account for push notifications",
        "Maps API key (Google Maps or equivalent)",
        "Basic understanding of mobile app architecture"
      ],
      steps: [
        {
          title: "Project Setup",
          description: "Initialize your mobile project with required dependencies and configuration",
          code: `# React Native setup
npx react-native init OnSATFleetApp
cd OnSATFleetApp

# Install required packages
npm install @react-native-async-storage/async-storage
npm install react-native-maps
npm install @react-native-firebase/app
npm install @react-native-firebase/messaging
npm install react-native-background-job
npm install axios

# Flutter setup (alternative)
flutter create onsat_fleet_app
cd onsat_fleet_app

# Add to pubspec.yaml
dependencies:
  http: ^0.13.5
  google_maps_flutter: ^2.2.3
  firebase_messaging: ^14.2.1
  shared_preferences: ^2.0.17`,
          language: "bash"
        },
        {
          title: "API Service Implementation",
          description: "Create a service layer for handling onSAT API communication with offline support",
          code: `// React Native API Service
import AsyncStorage from '@react-native-async-storage/async-storage';

class OnSATApiService {
  constructor() {
    this.baseUrl = 'http://YOUR_SERVER_IP/webservice';
    this.credentials = {
      username: 'demo@myonsat.com',
      password: 'Demo123*',
      company: 'onSATDemo'
    };
  }

  async fetchVehicleData() {
    try {
      const url = \`\${this.baseUrl}?token=getLiveData&user=\${this.credentials.username}&pass=\${this.credentials.password}&company=\${this.credentials.company}&format=json\`;
      
      const response = await fetch(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'OnSATMobileApp/1.0'
        }
      });

      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }

      const data = await response.json();
      const vehicleData = data.root?.VehicleData || [];
      
      // Cache data for offline use
      await AsyncStorage.setItem('vehicleData', JSON.stringify({
        data: vehicleData,
        timestamp: Date.now()
      }));
      
      return vehicleData;
    } catch (error) {
      console.log('API fetch failed, loading cached data:', error.message);
      return await this.getCachedData();
    }
  }

  async getCachedData() {
    try {
      const cached = await AsyncStorage.getItem('vehicleData');
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        // Return cached data if less than 10 minutes old
        if (Date.now() - timestamp < 10 * 60 * 1000) {
          return data;
        }
      }
    } catch (error) {
      console.error('Error loading cached data:', error);
    }
    return [];
  }
}`,
          language: "JavaScript"
        },
        {
          title: "Real-time Map Component",
          description: "Implement a map component with real-time vehicle tracking and clustering",
          code: `import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, Cluster } from 'react-native-maps';

const FleetMapView = ({ vehicles, onVehicleSelect }) => {
  const [region, setRegion] = useState({
    latitude: 23.0225,
    longitude: 72.5714,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const getMarkerColor = (vehicle) => {
    if (vehicle.Status === 'MOVING') return '#4CAF50';
    if (vehicle.Status === 'STOP') return '#FF9800';
    if (vehicle.GPS === 'OFF') return '#F44336';
    return '#9E9E9E';
  };

  const getMarkerIcon = (vehicle) => {
    switch (vehicle.Status) {
      case 'MOVING': return require('../assets/truck-moving.png');
      case 'STOP': return require('../assets/truck-stopped.png');
      default: return require('../assets/truck-offline.png');
    }
  };

  useEffect(() => {
    if (vehicles.length > 0) {
      // Auto-fit map to show all vehicles
      const coordinates = vehicles
        .filter(v => v.Latitude && v.Longitude)
        .map(v => ({
          latitude: parseFloat(v.Latitude),
          longitude: parseFloat(v.Longitude)
        }));
      
      if (coordinates.length > 0) {
        mapRef.current?.fitToCoordinates(coordinates, {
          edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
          animated: true
        });
      }
    }
  }, [vehicles]);

  return (
    <MapView
      style={styles.map}
      region={region}
      onRegionChangeComplete={setRegion}
      showsUserLocation={true}
      showsMyLocationButton={true}
      cluster={true}
    >
      {vehicles.map((vehicle, index) => {
        if (!vehicle.Latitude || !vehicle.Longitude) return null;
        
        return (
          <Marker
            key={\`vehicle-\${index}\`}
            coordinate={{
              latitude: parseFloat(vehicle.Latitude),
              longitude: parseFloat(vehicle.Longitude)
            }}
            title={vehicle.Vehicle_Name}
            description={\`Status: \${vehicle.Status} | Speed: \${vehicle.Speed} km/h\`}
            image={getMarkerIcon(vehicle)}
            onPress={() => onVehicleSelect(vehicle)}
          />
        );
      })}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});

export default FleetMapView;`,
          language: "JavaScript"
        },
        {
          title: "Background Data Sync",
          description: "Set up background sync to keep vehicle data current even when app is not active",
          code: `import BackgroundJob from 'react-native-background-job';
import PushNotification from 'react-native-push-notification';

class BackgroundSyncService {
  constructor(apiService) {
    this.apiService = apiService;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;
    
    BackgroundJob.start({
      jobName: 'VehicleDataSync',
      period: 120000, // 2 minutes
      taskName: 'syncVehicleData',
      taskParameters: {}
    });
    
    this.isRunning = true;
    console.log('Background sync started');
  }

  stop() {
    BackgroundJob.stop();
    this.isRunning = false;
    console.log('Background sync stopped');
  }

  async handleBackgroundSync() {
    try {
      const vehicles = await this.apiService.fetchVehicleData();
      await this.checkForAlerts(vehicles);
    } catch (error) {
      console.error('Background sync failed:', error);
    }
  }

  async checkForAlerts(vehicles) {
    const offlineVehicles = vehicles.filter(v => v.GPS === 'OFF');
    const speedingVehicles = vehicles.filter(v => 
      parseFloat(v.Speed) > 80 && v.Status === 'MOVING'
    );

    if (offlineVehicles.length > 0) {
      PushNotification.localNotification({
        title: 'Vehicles Offline',
        message: \`\${offlineVehicles.length} vehicle(s) have GPS offline\`,
        data: { type: 'offline_alert', vehicles: offlineVehicles }
      });
    }

    if (speedingVehicles.length > 0) {
      PushNotification.localNotification({
        title: 'Speed Alert',
        message: \`\${speedingVehicles.length} vehicle(s) exceeding speed limit\`,
        data: { type: 'speed_alert', vehicles: speedingVehicles }
      });
    }
  }
}

// Register background task
BackgroundJob.register({
  jobName: 'VehicleDataSync',
  job: () => {
    // This runs in background
    const syncService = new BackgroundSyncService(new OnSATApiService());
    syncService.handleBackgroundSync();
  }
});`,
          language: "JavaScript"
        }
      ],
      codeExamples: [
        {
          title: "Flutter Implementation Example",
          language: "Dart",
          code: `import 'package:flutter/material.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'dart:async';

class FleetTrackingScreen extends StatefulWidget {
  @override
  _FleetTrackingScreenState createState() => _FleetTrackingScreenState();
}

class _FleetTrackingScreenState extends State<FleetTrackingScreen> {
  GoogleMapController? mapController;
  Set<Marker> markers = {};
  Timer? dataTimer;
  List<Vehicle> vehicles = [];

  @override
  void initState() {
    super.initState();
    startDataSync();
  }

  void startDataSync() {
    dataTimer = Timer.periodic(Duration(minutes: 2), (timer) {
      fetchVehicleData();
    });
    fetchVehicleData(); // Initial load
  }

  Future<void> fetchVehicleData() async {
    try {
      final response = await http.get(
        Uri.parse('http://YOUR_SERVER/webservice?token=getLiveData&user=demo@myonsat.com&pass=Demo123*&company=onSATDemo&format=json'),
        headers: {'User-Agent': 'FlutterApp/1.0'},
      ).timeout(Duration(seconds: 10));

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        final vehicleList = data['root']['VehicleData'] as List;
        
        setState(() {
          vehicles = vehicleList.map((v) => Vehicle.fromJson(v)).toList();
          updateMarkers();
        });
      }
    } catch (e) {
      print('Error fetching data: \$e');
    }
  }

  void updateMarkers() {
    markers.clear();
    for (var vehicle in vehicles) {
      if (vehicle.latitude != null && vehicle.longitude != null) {
        markers.add(
          Marker(
            markerId: MarkerId(vehicle.vehicleNo),
            position: LatLng(vehicle.latitude!, vehicle.longitude!),
            infoWindow: InfoWindow(
              title: vehicle.vehicleName,
              snippet: 'Status: \${vehicle.status} | Speed: \${vehicle.speed}',
            ),
            icon: _getMarkerIcon(vehicle.status),
          ),
        );
      }
    }
  }

  BitmapDescriptor _getMarkerIcon(String status) {
    switch (status) {
      case 'MOVING':
        return BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueGreen);
      case 'STOP':
        return BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueOrange);
      default:
        return BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueRed);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Fleet Tracking'),
        actions: [
          IconButton(
            icon: Icon(Icons.refresh),
            onPressed: fetchVehicleData,
          ),
        ],
      ),
      body: GoogleMap(
        onMapCreated: (GoogleMapController controller) {
          mapController = controller;
        },
        markers: markers,
        initialCameraPosition: CameraPosition(
          target: LatLng(23.0225, 72.5714),
          zoom: 10,
        ),
        myLocationEnabled: true,
        myLocationButtonEnabled: true,
      ),
    );
  }

  @override
  void dispose() {
    dataTimer?.cancel();
    super.dispose();
  }
}

class Vehicle {
  final String vehicleName;
  final String vehicleNo;
  final double? latitude;
  final double? longitude;
  final String status;
  final String speed;

  Vehicle({
    required this.vehicleName,
    required this.vehicleNo,
    this.latitude,
    this.longitude,
    required this.status,
    required this.speed,
  });

  factory Vehicle.fromJson(Map<String, dynamic> json) {
    return Vehicle(
      vehicleName: json['Vehicle_Name'] ?? '',
      vehicleNo: json['Vehicle_No'] ?? '',
      latitude: double.tryParse(json['Latitude'] ?? ''),
      longitude: double.tryParse(json['Longitude'] ?? ''),
      status: json['Status'] ?? '',
      speed: json['Speed'] ?? '0',
    );
  }
}`,
          description: "Complete Flutter implementation with Google Maps integration and real-time vehicle tracking."
        }
      ],
      tips: [
        "Implement efficient map clustering for areas with many vehicles to improve performance",
        "Use background sync with appropriate intervals to balance data freshness and battery life",
        "Cache map tiles and vehicle data for offline functionality",
        "Implement push notifications for critical alerts like vehicle breakdowns or geofence violations",
        "Use proper error handling and retry logic for network requests",
        "Optimize marker rendering for smooth map performance with large fleets",
        "Implement user authentication and role-based access control",
        "Add data usage optimization for mobile networks",
        "Use deep linking to allow direct navigation to specific vehicles",
        "Implement proper state management (Redux/Provider) for complex apps"
      ],
      troubleshooting: [
        {
          issue: "App crashes when loading large number of vehicles on map",
          solution: "Implement marker clustering and lazy loading. Only show vehicles within current map viewport and use pagination for large datasets."
        },
        {
          issue: "Background sync drains battery quickly",
          solution: "Optimize sync intervals based on app usage patterns. Use intelligent scheduling and reduce sync frequency when app is inactive."
        },
        {
          issue: "Map markers don't update in real-time",
          solution: "Ensure proper state management and marker key uniqueness. Use vehicle ID as marker key and implement proper React/Flutter state updates."
        },
        {
          issue: "GPS coordinates appear as 0,0 or null",
          solution: "Add validation for coordinate values and handle offline vehicles gracefully. Display appropriate status indicators for vehicles without GPS data."
        },
        {
          issue: "Push notifications not working on iOS",
          solution: "Ensure proper iOS certificates and permissions are configured. Test with both development and production APNS certificates."
        }
      ]
    },
    {
      id: "business-intelligence",
      title: "Business Intelligence Integration",
      description: "Import vehicle data into BI tools for analytics and reporting",
      technologies: ["ETL Pipelines", "Power BI", "Tableau", "Data Warehousing", "Scheduled Jobs"],
      overview: "Transform onSAT vehicle data into actionable business insights using modern BI tools. This guide covers data extraction, transformation, loading (ETL) processes, and creating compelling dashboards for fleet analytics.",
      prerequisites: [
        "Access to BI tools (Power BI, Tableau, or similar)",
        "Data warehouse or analytics database",
        "onSAT API credentials with data access",
        "Understanding of data modeling concepts",
        "ETL tool or custom scripting capability"
      ],
      steps: [
        {
          title: "Design Data Warehouse Schema",
          description: "Create a star schema optimized for analytics and reporting with proper fact and dimension tables",
          code: `-- Dimension Tables
CREATE TABLE dim_vehicles (
  vehicle_key INT PRIMARY KEY AUTO_INCREMENT,
  vehicle_no VARCHAR(50) UNIQUE NOT NULL,
  vehicle_name VARCHAR(100),
  company VARCHAR(100),
  vehicle_type VARCHAR(50),
  registration_date DATE,
  is_active BOOLEAN DEFAULT TRUE,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE dim_locations (
  location_key INT PRIMARY KEY AUTO_INCREMENT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  geohash VARCHAR(20),
  INDEX idx_coordinates (latitude, longitude),
  INDEX idx_geohash (geohash)
);

CREATE TABLE dim_time (
  time_key INT PRIMARY KEY,
  date_value DATE,
  year INT,
  quarter INT,
  month INT,
  day INT,
  hour INT,
  minute INT,
  day_of_week INT,
  week_of_year INT,
  is_weekend BOOLEAN,
  is_holiday BOOLEAN
);

-- Fact Table
CREATE TABLE fact_vehicle_tracking (
  tracking_key BIGINT PRIMARY KEY AUTO_INCREMENT,
  vehicle_key INT,
  location_key INT,
  time_key INT,
  status VARCHAR(50),
  speed DECIMAL(5, 2),
  gps_status ENUM('ON', 'OFF'),
  ignition_status ENUM('ON', 'OFF'),
  power_status ENUM('ON', 'OFF'),
  battery_percentage INT,
  fuel_level DECIMAL(5, 2),
  mileage DECIMAL(10, 2),
  engine_hours DECIMAL(8, 2),
  recorded_timestamp TIMESTAMP,
  
  FOREIGN KEY (vehicle_key) REFERENCES dim_vehicles(vehicle_key),
  FOREIGN KEY (location_key) REFERENCES dim_locations(location_key),
  FOREIGN KEY (time_key) REFERENCES dim_time(time_key),
  
  INDEX idx_vehicle_time (vehicle_key, time_key),
  INDEX idx_recorded_timestamp (recorded_timestamp),
  INDEX idx_status (status),
  PARTITION BY RANGE (time_key) (
    PARTITION p_current VALUES LESS THAN (MAXVALUE)
  )
);`,
          language: "SQL"
        },
        {
          title: "ETL Pipeline Implementation",
          description: "Build a robust ETL pipeline to extract, transform, and load data from onSAT API into your data warehouse",
          code: `import pandas as pd
import requests
from sqlalchemy import create_engine
from datetime import datetime, timedelta
import logging
import hashlib

class OnSATETLPipeline:
    def __init__(self, config):
        self.config = config
        self.engine = create_engine(config['database_url'])
        self.setup_logging()
    
    def setup_logging(self):
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler('etl_pipeline.log'),
                logging.StreamHandler()
            ]
        )
        self.logger = logging.getLogger(__name__)
    
    def extract_data(self):
        """Extract data from onSAT API"""
        try:
            url = f"{self.config['api_base_url']}/webservice"
            params = {
                'token': 'getLiveData',
                'user': self.config['username'],
                'pass': self.config['password'],
                'company': self.config['company'],
                'format': 'json'
            }
            
            response = requests.get(url, params=params, timeout=30)
            response.raise_for_status()
            
            data = response.json()
            vehicle_data = data.get('root', {}).get('VehicleData', [])
            
            self.logger.info(f"Extracted {len(vehicle_data)} vehicle records")
            return vehicle_data
            
        except Exception as e:
            self.logger.error(f"Data extraction failed: {e}")
            raise
    
    def transform_data(self, raw_data):
        """Transform raw API data into analytics-ready format"""
        transformed_records = []
        
        for record in raw_data:
            try:
                # Clean and validate data
                cleaned_record = {
                    'vehicle_no': record.get('Vehicle_No', '').strip(),
                    'vehicle_name': record.get('Vehicle_Name', '').strip(),
                    'company': record.get('Company', '').strip(),
                    'latitude': self._safe_float(record.get('Latitude')),
                    'longitude': self._safe_float(record.get('Longitude')),
                    'status': record.get('Status', 'UNKNOWN').upper(),
                    'speed': self._safe_float(record.get('Speed')),
                    'gps_status': record.get('GPS', 'OFF').upper(),
                    'ignition_status': record.get('IGN', 'OFF').upper(),
                    'power_status': record.get('Power', 'OFF').upper(),
                    'battery_percentage': self._safe_int(record.get('battery_percentage')),
                    'location_name': record.get('Location', '').strip(),
                    'recorded_timestamp': datetime.utcnow()
                }
                
                # Add calculated fields
                cleaned_record['location_hash'] = self._generate_location_hash(
                    cleaned_record['latitude'], 
                    cleaned_record['longitude']
                )
                
                cleaned_record['time_key'] = int(datetime.utcnow().strftime('%Y%m%d%H%M'))
                
                # Data quality checks
                if self._validate_record(cleaned_record):
                    transformed_records.append(cleaned_record)
                else:
                    self.logger.warning(f"Invalid record skipped: {cleaned_record['vehicle_no']}")
                    
            except Exception as e:
                self.logger.error(f"Error transforming record: {e}")
                continue
        
        self.logger.info(f"Transformed {len(transformed_records)} valid records")
        return transformed_records
    
    def load_dimensions(self, data):
        """Load dimension tables"""
        # Load vehicle dimension
        vehicles_df = pd.DataFrame([{
            'vehicle_no': r['vehicle_no'],
            'vehicle_name': r['vehicle_name'],
            'company': r['company']
        } for r in data]).drop_duplicates('vehicle_no')
        
        vehicles_df.to_sql(
            'dim_vehicles', 
            self.engine, 
            if_exists='append', 
            index=False,
            method='ignore'  # Ignore duplicates
        )
        
        # Load location dimension
        locations_df = pd.DataFrame([{
            'latitude': r['latitude'],
            'longitude': r['longitude'],
            'geohash': r['location_hash']
        } for r in data if r['latitude'] and r['longitude']]).drop_duplicates(['latitude', 'longitude'])
        
        locations_df.to_sql(
            'dim_locations',
            self.engine,
            if_exists='append',
            index=False,
            method='ignore'
        )
    
    def load_facts(self, data):
        """Load fact table with proper key lookups"""
        facts_data = []
        
        for record in data:
            fact_record = {
                'vehicle_key': self._get_vehicle_key(record['vehicle_no']),
                'location_key': self._get_location_key(record['latitude'], record['longitude']),
                'time_key': record['time_key'],
                'status': record['status'],
                'speed': record['speed'],
                'gps_status': record['gps_status'],
                'ignition_status': record['ignition_status'],
                'power_status': record['power_status'],
                'battery_percentage': record['battery_percentage'],
                'recorded_timestamp': record['recorded_timestamp']
            }
            facts_data.append(fact_record)
        
        facts_df = pd.DataFrame(facts_data)
        facts_df.to_sql(
            'fact_vehicle_tracking',
            self.engine,
            if_exists='append',
            index=False
        )
        
        self.logger.info(f"Loaded {len(facts_data)} fact records")
    
    def run_etl(self):
        """Execute complete ETL pipeline"""
        try:
            self.logger.info("Starting ETL pipeline")
            
            # Extract
            raw_data = self.extract_data()
            
            # Transform
            clean_data = self.transform_data(raw_data)
            
            # Load
            self.load_dimensions(clean_data)
            self.load_facts(clean_data)
            
            self.logger.info("ETL pipeline completed successfully")
            
        except Exception as e:
            self.logger.error(f"ETL pipeline failed: {e}")
            raise
    
    def _safe_float(self, value):
        try:
            return float(value) if value else None
        except (ValueError, TypeError):
            return None
    
    def _safe_int(self, value):
        try:
            return int(value) if value else None
        except (ValueError, TypeError):
            return None
    
    def _generate_location_hash(self, lat, lng):
        if lat and lng:
            return hashlib.md5(f"{lat:.6f},{lng:.6f}".encode()).hexdigest()[:16]
        return None
    
    def _validate_record(self, record):
        return (
            record['vehicle_no'] and 
            record['company'] and
            record['status'] in ['MOVING', 'STOP', 'IDLE', 'UNKNOWN']
        )

# Usage
if __name__ == "__main__":
    config = {
        'api_base_url': 'http://YOUR_SERVER_IP',
        'username': 'demo@myonsat.com',
        'password': 'Demo123*',
        'company': 'onSATDemo',
        'database_url': 'mysql://user:pass@localhost/analytics_db'
    }
    
    pipeline = OnSATETLPipeline(config)
    pipeline.run_etl()`,
          language: "Python"
        },
        {
          title: "Power BI Data Connection",
          description: "Set up Power BI to connect to your data warehouse and create live dashboards",
          code: `-- Power BI Custom SQL Query for Fleet Analytics
SELECT 
    v.vehicle_name,
    v.vehicle_no,
    v.company,
    f.status,
    f.speed,
    f.gps_status,
    f.ignition_status,
    f.battery_percentage,
    l.latitude,
    l.longitude,
    l.city,
    l.state,
    t.date_value,
    t.hour,
    t.day_of_week,
    f.recorded_timestamp,
    
    -- Calculated measures
    CASE 
        WHEN f.status = 'MOVING' THEN 1 
        ELSE 0 
    END AS is_moving,
    
    CASE 
        WHEN f.gps_status = 'OFF' THEN 1 
        ELSE 0 
    END AS is_offline,
    
    CASE 
        WHEN f.speed > 80 THEN 1 
        ELSE 0 
    END AS is_speeding,
    
    -- Distance calculation (approximate)
    LAG(l.latitude) OVER (PARTITION BY v.vehicle_key ORDER BY f.recorded_timestamp) AS prev_lat,
    LAG(l.longitude) OVER (PARTITION BY v.vehicle_key ORDER BY f.recorded_timestamp) AS prev_lng,
    
    -- Time-based calculations
    EXTRACT(HOUR FROM f.recorded_timestamp) AS hour_of_day,
    CASE 
        WHEN EXTRACT(HOUR FROM f.recorded_timestamp) BETWEEN 6 AND 18 THEN 'Day'
        ELSE 'Night'
    END AS time_period

FROM fact_vehicle_tracking f
JOIN dim_vehicles v ON f.vehicle_key = v.vehicle_key
JOIN dim_locations l ON f.location_key = l.location_key  
JOIN dim_time t ON f.time_key = t.time_key
WHERE f.recorded_timestamp >= DATEADD(day, -30, GETDATE())
ORDER BY v.vehicle_no, f.recorded_timestamp;

-- KPI Queries for Power BI Measures

-- Fleet Utilization Rate
SELECT 
    company,
    COUNT(DISTINCT vehicle_key) as total_vehicles,
    COUNT(DISTINCT CASE WHEN status = 'MOVING' THEN vehicle_key END) as active_vehicles,
    ROUND(
        (COUNT(DISTINCT CASE WHEN status = 'MOVING' THEN vehicle_key END) * 100.0) / 
        COUNT(DISTINCT vehicle_key), 2
    ) as utilization_rate
FROM fact_vehicle_tracking f
JOIN dim_vehicles v ON f.vehicle_key = v.vehicle_key
WHERE recorded_timestamp >= DATEADD(hour, -1, GETDATE())
GROUP BY company;

-- Average Speed by Vehicle Type
SELECT 
    v.vehicle_type,
    v.company,
    AVG(f.speed) as avg_speed,
    MAX(f.speed) as max_speed,
    COUNT(*) as data_points
FROM fact_vehicle_tracking f
JOIN dim_vehicles v ON f.vehicle_key = v.vehicle_key
WHERE f.status = 'MOVING' 
    AND f.speed > 0
    AND f.recorded_timestamp >= DATEADD(day, -7, GETDATE())
GROUP BY v.vehicle_type, v.company
ORDER BY avg_speed DESC;`,
          language: "SQL"
        }
      ],
      codeExamples: [
        {
          title: "Tableau Data Connector",
          language: "JavaScript",
          code: `// Tableau Web Data Connector for onSAT Data
(function() {
    var myConnector = tableau.makeConnector();

    myConnector.getSchema = function(schemaCallback) {
        var vehicleTrackingSchema = {
            id: "onSATVehicleTracking",
            alias: "Vehicle Tracking Data",
            columns: [
                { id: "vehicle_no", alias: "Vehicle Number", dataType: tableau.dataTypeEnum.string },
                { id: "vehicle_name", alias: "Vehicle Name", dataType: tableau.dataTypeEnum.string },
                { id: "company", alias: "Company", dataType: tableau.dataTypeEnum.string },
                { id: "latitude", alias: "Latitude", dataType: tableau.dataTypeEnum.float },
                { id: "longitude", alias: "Longitude", dataType: tableau.dataTypeEnum.float },
                { id: "status", alias: "Status", dataType: tableau.dataTypeEnum.string },
                { id: "speed", alias: "Speed", dataType: tableau.dataTypeEnum.float },
                { id: "gps_status", alias: "GPS Status", dataType: tableau.dataTypeEnum.string },
                { id: "ignition_status", alias: "Ignition", dataType: tableau.dataTypeEnum.string },
                { id: "battery_percentage", alias: "Battery %", dataType: tableau.dataTypeEnum.int },
                { id: "location_name", alias: "Location", dataType: tableau.dataTypeEnum.string },
                { id: "timestamp", alias: "Timestamp", dataType: tableau.dataTypeEnum.datetime }
            ]
        };
        
        schemaCallback([vehicleTrackingSchema]);
    };

    myConnector.getData = function(table, doneCallback) {
        var connectionData = JSON.parse(tableau.connectionData);
        var apiUrl = connectionData.apiUrl;
        var credentials = connectionData.credentials;
        
        var requestUrl = apiUrl + "?token=getLiveData&" +
                        "user=" + encodeURIComponent(credentials.username) + "&" +
                        "pass=" + encodeURIComponent(credentials.password) + "&" +
                        "company=" + encodeURIComponent(credentials.company) + "&" +
                        "format=json";

        $.ajax({
            url: requestUrl,
            type: 'GET',
            timeout: 30000,
            success: function(response) {
                var vehicleData = response.root ? response.root.VehicleData : [];
                var tableData = [];

                for (var i = 0; i < vehicleData.length; i++) {
                    var vehicle = vehicleData[i];
                    tableData.push({
                        "vehicle_no": vehicle.Vehicle_No || "",
                        "vehicle_name": vehicle.Vehicle_Name || "",
                        "company": vehicle.Company || "",
                        "latitude": parseFloat(vehicle.Latitude) || null,
                        "longitude": parseFloat(vehicle.Longitude) || null,
                        "status": vehicle.Status || "",
                        "speed": parseFloat(vehicle.Speed) || null,
                        "gps_status": vehicle.GPS || "",
                        "ignition_status": vehicle.IGN || "",
                        "battery_percentage": parseInt(vehicle.battery_percentage) || null,
                        "location_name": vehicle.Location || "",
                        "timestamp": new Date().toISOString()
                    });
                }

                table.appendRows(tableData);
                doneCallback();
            },
            error: function(xhr, status, error) {
                tableau.abortWithError("Unable to fetch data: " + error);
            }
        });
    };

    tableau.registerConnector(myConnector);

    // Setup UI
    $(document).ready(function() {
        $("#submitButton").click(function() {
            var connectionData = {
                apiUrl: $("#api-url").val().trim(),
                credentials: {
                    username: $("#username").val().trim(),
                    password: $("#password").val().trim(),
                    company: $("#company").val().trim()
                }
            };

            if (!connectionData.apiUrl || !connectionData.credentials.username || 
                !connectionData.credentials.password || !connectionData.credentials.company) {
                alert("Please fill in all required fields");
                return;
            }

            tableau.connectionData = JSON.stringify(connectionData);
            tableau.connectionName = "onSAT Fleet Data";
            tableau.submit();
        });
    });
})();`,
          description: "Custom Tableau Web Data Connector for real-time onSAT data integration with error handling and validation."
        },
        {
          title: "Automated Reporting Script",
          language: "Python",
          code: `import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sqlalchemy import create_engine
from datetime import datetime, timedelta
import os

class FleetReportGenerator:
    def __init__(self, config):
        self.config = config
        self.engine = create_engine(config['database_url'])
        
    def generate_daily_report(self):
        """Generate comprehensive daily fleet report"""
        yesterday = datetime.now() - timedelta(days=1)
        report_date = yesterday.strftime('%Y-%m-%d')
        
        # Fetch data
        fleet_summary = self._get_fleet_summary(yesterday)
        vehicle_performance = self._get_vehicle_performance(yesterday)
        alerts = self._get_alerts(yesterday)
        
        # Generate visualizations
        charts = self._create_charts(fleet_summary, vehicle_performance)
        
        # Create report
        report_html = self._create_html_report(
            report_date, fleet_summary, vehicle_performance, alerts, charts
        )
        
        # Send report
        self._send_email_report(report_html, report_date)
        
    def _get_fleet_summary(self, date):
        query = """
        SELECT 
            v.company,
            COUNT(DISTINCT v.vehicle_key) as total_vehicles,
            COUNT(DISTINCT CASE WHEN f.status = 'MOVING' THEN v.vehicle_key END) as active_vehicles,
            AVG(CASE WHEN f.status = 'MOVING' THEN f.speed END) as avg_speed,
            SUM(CASE WHEN f.gps_status = 'OFF' THEN 1 ELSE 0 END) as gps_offline_count,
            AVG(f.battery_percentage) as avg_battery,
            COUNT(CASE WHEN f.speed > 80 THEN 1 END) as speeding_incidents
        FROM dim_vehicles v
        JOIN fact_vehicle_tracking f ON v.vehicle_key = f.vehicle_key
        JOIN dim_time t ON f.time_key = t.time_key
        WHERE t.date_value = %s
        GROUP BY v.company
        """
        return pd.read_sql(query, self.engine, params=[date.date()])
    
    def _get_vehicle_performance(self, date):
        query = """
        SELECT 
            v.vehicle_no,
            v.vehicle_name,
            v.company,
            AVG(f.speed) as avg_speed,
            MAX(f.speed) as max_speed,
            COUNT(CASE WHEN f.status = 'MOVING' THEN 1 END) as active_hours,
            AVG(f.battery_percentage) as avg_battery,
            COUNT(CASE WHEN f.gps_status = 'OFF' THEN 1 END) as offline_periods
        FROM dim_vehicles v
        JOIN fact_vehicle_tracking f ON v.vehicle_key = f.vehicle_key
        JOIN dim_time t ON f.time_key = t.time_key
        WHERE t.date_value = %s
        GROUP BY v.vehicle_key, v.vehicle_no, v.vehicle_name, v.company
        ORDER BY avg_speed DESC
        """
        return pd.read_sql(query, self.engine, params=[date.date()])
    
    def _create_charts(self, fleet_summary, vehicle_performance):
        charts = {}
        
        # Fleet utilization chart
        plt.figure(figsize=(10, 6))
        fleet_summary['utilization'] = (fleet_summary['active_vehicles'] / fleet_summary['total_vehicles']) * 100
        sns.barplot(data=fleet_summary, x='company', y='utilization')
        plt.title('Fleet Utilization Rate by Company')
        plt.ylabel('Utilization %')
        plt.xticks(rotation=45)
        plt.tight_layout()
        utilization_chart = 'utilization_chart.png'
        plt.savefig(utilization_chart)
        charts['utilization'] = utilization_chart
        plt.close()
        
        # Speed distribution
        plt.figure(figsize=(10, 6))
        vehicle_performance['avg_speed'].hist(bins=20, edgecolor='black')
        plt.title('Average Speed Distribution')
        plt.xlabel('Speed (km/h)')
        plt.ylabel('Number of Vehicles')
        plt.tight_layout()
        speed_chart = 'speed_distribution.png'
        plt.savefig(speed_chart)
        charts['speed'] = speed_chart
        plt.close()
        
        return charts
    
    def _create_html_report(self, date, fleet_summary, vehicle_performance, alerts, charts):
        html = f"""
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; margin: 20px; }}
                table {{ border-collapse: collapse; width: 100%; margin: 20px 0; }}
                th, td {{ border: 1px solid #ddd; padding: 12px; text-align: left; }}
                th {{ background-color: #f2f2f2; }}
                .header {{ color: #2c3e50; text-align: center; }}
                .summary {{ background-color: #ecf0f1; padding: 15px; margin: 20px 0; }}
                .chart {{ text-align: center; margin: 20px 0; }}
                .alert {{ background-color: #f8d7da; padding: 10px; margin: 10px 0; border-left: 4px solid #dc3545; }}
            </style>
        </head>
        <body>
            <h1 class="header">Daily Fleet Report - {date}</h1>
            
            <div class="summary">
                <h2>Executive Summary</h2>
                <p>Total Active Companies: {len(fleet_summary)}</p>
                <p>Total Fleet Size: {fleet_summary['total_vehicles'].sum()}</p>
                <p>Average Utilization: {(fleet_summary['active_vehicles'].sum() / fleet_summary['total_vehicles'].sum() * 100):.1f}%</p>
            </div>
            
            <h2>Fleet Summary by Company</h2>
            {fleet_summary.to_html(index=False, classes='data-table')}
            
            <h2>Top Performing Vehicles</h2>
            {vehicle_performance.head(10).to_html(index=False, classes='data-table')}
            
            <div class="chart">
                <h2>Fleet Utilization</h2>
                <img src="cid:utilization_chart" alt="Utilization Chart" style="max-width: 100%;">
            </div>
            
            <div class="chart">
                <h2>Speed Distribution</h2>
                <img src="cid:speed_chart" alt="Speed Chart" style="max-width: 100%;">
            </div>
            
        </body>
        </html>
        """
        return html
    
    def _send_email_report(self, html_content, date):
        msg = MIMEMultipart('related')
        msg['From'] = self.config['email']['from_address']
        msg['To'] = ', '.join(self.config['email']['to_addresses'])
        msg['Subject'] = f"Daily Fleet Report - {date}"
        
        # Attach HTML content
        msg.attach(MIMEText(html_content, 'html'))
        
        # Attach chart images
        for chart_name, chart_file in [('utilization_chart', 'utilization_chart.png'), ('speed_chart', 'speed_distribution.png')]:
            if os.path.exists(chart_file):
                with open(chart_file, 'rb') as f:
                    img = MIMEBase('application', 'octet-stream')
                    img.set_payload(f.read())
                    encoders.encode_base64(img)
                    img.add_header('Content-ID', f'<{chart_name}>')
                    msg.attach(img)
        
        # Send email
        try:
            server = smtplib.SMTP(self.config['email']['smtp_server'], self.config['email']['smtp_port'])
            server.starttls()
            server.login(self.config['email']['username'], self.config['email']['password'])
            server.send_message(msg)
            server.quit()
            print(f"Report sent successfully for {date}")
        except Exception as e:
            print(f"Failed to send report: {e}")
        
        # Cleanup chart files
        for chart_file in ['utilization_chart.png', 'speed_distribution.png']:
            if os.path.exists(chart_file):
                os.remove(chart_file)

# Usage
config = {
    'database_url': 'mysql://user:pass@localhost/analytics_db',
    'email': {
        'smtp_server': 'smtp.gmail.com',
        'smtp_port': 587,
        'username': 'reports@company.com',
        'password': 'app_password',
        'from_address': 'reports@company.com',
        'to_addresses': ['manager@company.com', 'fleet@company.com']
    }
}

reporter = FleetReportGenerator(config)
reporter.generate_daily_report()`,
          description: "Automated daily reporting system with visualizations and email distribution for stakeholders."
        }
      ],
      tips: [
        "Design your data warehouse with proper star schema for optimal query performance",
        "Implement data quality checks and validation in your ETL pipeline",
        "Use partitioning on large fact tables to improve query performance",
        "Set up incremental data loading to handle large datasets efficiently",
        "Create pre-aggregated summary tables for common dashboard queries",
        "Implement proper error handling and logging in your ETL processes",
        "Use connection pooling for database connections in production",
        "Set up monitoring and alerting for ETL pipeline failures",
        "Document your data models and business logic for team collaboration",
        "Implement data retention policies to manage storage costs"
      ],
      troubleshooting: [
        {
          issue: "Power BI refresh failures due to timeout",
          solution: "Optimize your SQL queries, add proper indexing, and consider using incremental refresh. Break large datasets into smaller chunks with pagination."
        },
        {
          issue: "ETL pipeline performance degrades over time",
          solution: "Implement incremental loading instead of full refreshes. Add database maintenance tasks like index rebuilding and statistics updates."
        },
        {
          issue: "Data inconsistencies between source and warehouse",
          solution: "Add data validation checks, implement proper error handling, and set up reconciliation reports to compare source and target data."
        },
        {
          issue: "Dashboard queries are slow",
          solution: "Create materialized views or summary tables for common aggregations. Implement proper indexing strategy and consider columnstore indexes for analytics workloads."
        },
        {
          issue: "Memory errors during large data processing",
          solution: "Process data in chunks using pandas chunking or streaming techniques. Optimize memory usage by selecting only required columns and using appropriate data types."
        }
      ]
    },
    {
      id: "custom-dashboard",
      title: "Custom Dashboard Development",
      description: "Create custom web dashboards with live vehicle tracking",
      technologies: ["JavaScript", "React", "WebSocket", "Maps API", "Chart.js"],
      overview: "Build responsive, real-time web dashboards for fleet monitoring with interactive maps, live charts, and customizable widgets. This guide covers both basic and advanced dashboard implementations with real-time data updates.",
      prerequisites: [
        "Modern web development environment (Node.js, npm/yarn)",
        "Basic knowledge of React or similar framework",
        "Maps API key (Google Maps, Mapbox, or OpenStreetMap)",
        "onSAT API access credentials",
        "WebSocket server capability (optional for real-time updates)"
      ],
      steps: [
        {
          title: "Project Setup and Dependencies",
          description: "Initialize a React project with required dependencies for mapping, charting, and real-time updates",
          code: `# Create React app
npx create-react-app fleet-dashboard
cd fleet-dashboard

# Install required dependencies
npm install react-leaflet leaflet
npm install chart.js react-chartjs-2
npm install socket.io-client
npm install axios
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
npm install date-fns
npm install react-grid-layout

# Install development dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Package.json dependencies section should include:
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-leaflet": "^4.2.1",
    "leaflet": "^1.9.4",
    "chart.js": "^4.2.1",
    "react-chartjs-2": "^5.2.0",
    "socket.io-client": "^4.6.1",
    "axios": "^1.3.4",
    "@mui/material": "^5.11.15",
    "@emotion/react": "^11.10.6",
    "@emotion/styled": "^11.10.6",
    "date-fns": "^2.29.3",
    "react-grid-layout": "^1.3.4"
  }
}`,
          language: "bash"
        },
        {
          title: "Core Dashboard Architecture",
          description: "Set up the main dashboard structure with reusable components and state management",
          code: `// src/components/Dashboard.js
import React, { useState, useEffect, useCallback } from 'react';
import { Grid, Paper, AppBar, Toolbar, Typography, Box } from '@mui/material';
import FleetMap from './FleetMap';
import VehicleList from './VehicleList';
import FleetStats from './FleetStats';
import AlertPanel from './AlertPanel';
import SpeedChart from './SpeedChart';
import UtilizationChart from './UtilizationChart';
import { ApiService } from '../services/ApiService';
import { WebSocketService } from '../services/WebSocketService';

const Dashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const apiService = new ApiService({
    serverIp: process.env.REACT_APP_ONSAT_SERVER,
    username: process.env.REACT_APP_ONSAT_USERNAME,
    password: process.env.REACT_APP_ONSAT_PASSWORD,
    company: process.env.REACT_APP_ONSAT_COMPANY
  });

  const fetchVehicleData = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiService.getVehicleData();
      setVehicles(data);
      setLastUpdate(new Date());
      
      // Check for alerts
      const newAlerts = checkForAlerts(data);
      setAlerts(newAlerts);
      
    } catch (error) {
      console.error('Failed to fetch vehicle data:', error);
      // Try to load cached data
      const cachedData = localStorage.getItem('vehicleData');
      if (cachedData) {
        setVehicles(JSON.parse(cachedData));
      }
    } finally {
      setLoading(false);
    }
  }, [apiService]);

  const checkForAlerts = (vehicleData) => {
    const alerts = [];
    
    vehicleData.forEach(vehicle => {
      // Speed alerts
      if (parseFloat(vehicle.Speed) > 80 && vehicle.Status === 'MOVING') {
        alerts.push({
          id: \`speed-\${vehicle.Vehicle_No}\`,
          type: 'warning',
          vehicle: vehicle.Vehicle_Name,
          message: \`Vehicle exceeding speed limit: \${vehicle.Speed} km/h\`,
          timestamp: new Date()
        });
      }
      
      // GPS offline alerts
      if (vehicle.GPS === 'OFF') {
        alerts.push({
          id: \`gps-\${vehicle.Vehicle_No}\`,
          type: 'error',
          vehicle: vehicle.Vehicle_Name,
          message: 'GPS signal lost',
          timestamp: new Date()
        });
      }
      
      // Low battery alerts
      const battery = parseInt(vehicle.battery_percentage);
      if (battery < 20) {
        alerts.push({
          id: \`battery-\${vehicle.Vehicle_No}\`,
          type: 'warning',
          vehicle: vehicle.Vehicle_Name,
          message: \`Low battery: \${battery}%\`,
          timestamp: new Date()
        });
      }
    });
    
    return alerts;
  };

  useEffect(() => {
    // Initial data fetch
    fetchVehicleData();
    
    // Set up polling for regular updates
    const interval = setInterval(fetchVehicleData, 120000); // 2 minutes
    
    // Set up WebSocket for real-time updates (optional)
    const wsService = new WebSocketService();
    wsService.connect();
    wsService.onVehicleUpdate((data) => {
      setVehicles(prevVehicles => {
        const updated = prevVehicles.map(vehicle => 
          vehicle.Vehicle_No === data.Vehicle_No ? data : vehicle
        );
        return updated;
      });
    });
    
    return () => {
      clearInterval(interval);
      wsService.disconnect();
    };
  }, [fetchVehicleData]);

  const dashboardStats = {
    totalVehicles: vehicles.length,
    activeVehicles: vehicles.filter(v => v.Status === 'MOVING').length,
    offlineVehicles: vehicles.filter(v => v.GPS === 'OFF').length,
    averageSpeed: vehicles
      .filter(v => v.Status === 'MOVING' && parseFloat(v.Speed) > 0)
      .reduce((sum, v) => sum + parseFloat(v.Speed), 0) / 
      vehicles.filter(v => v.Status === 'MOVING').length || 0
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Fleet Management Dashboard
          </Typography>
          <Typography variant="body2">
            Last Update: {lastUpdate ? lastUpdate.toLocaleTimeString() : 'Never'}
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Grid container spacing={3}>
          {/* Fleet Statistics */}
          <Grid item xs={12}>
            <FleetStats 
              stats={dashboardStats} 
              loading={loading}
              totalAlerts={alerts.length}
            />
          </Grid>

          {/* Main Map and Vehicle List */}
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 2, height: '600px' }}>
              <FleetMap 
                vehicles={vehicles}
                selectedVehicle={selectedVehicle}
                onVehicleSelect={setSelectedVehicle}
              />
            </Paper>
          </Grid>

          <Grid item xs={12} lg={4}>
            <VehicleList 
              vehicles={vehicles}
              selectedVehicle={selectedVehicle}
              onVehicleSelect={setSelectedVehicle}
              loading={loading}
            />
          </Grid>

          {/* Charts and Analytics */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <SpeedChart vehicles={vehicles} />
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <UtilizationChart vehicles={vehicles} />
            </Paper>
          </Grid>

          {/* Alerts Panel */}
          <Grid item xs={12}>
            <AlertPanel 
              alerts={alerts}
              onAlertDismiss={(alertId) => {
                setAlerts(alerts.filter(a => a.id !== alertId));
              }}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;`,
          language: "JavaScript"
        },
        {
          title: "Interactive Map Component",
          description: "Create a responsive map component with vehicle tracking, clustering, and real-time updates",
          code: `// src/components/FleetMap.js
import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon, divIcon } from 'leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';

// Custom vehicle icons
const createVehicleIcon = (status, isSelected = false) => {
  const getColor = () => {
    switch (status) {
      case 'MOVING': return isSelected ? '#2196F3' : '#4CAF50';
      case 'STOP': return isSelected ? '#2196F3' : '#FF9800';
      default: return isSelected ? '#2196F3' : '#F44336';
    }
  };

  return new Icon({
    iconUrl: \`data:image/svg+xml;base64,\${btoa(\`
      <svg width="24" height="24" viewBox="0 0 24 24" fill="\${getColor()}" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"/>
        <circle cx="12" cy="12" r="3" fill="white"/>
      </svg>
    \`)}\`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });
};

// Map controller for auto-fitting bounds
const MapController = ({ vehicles, selectedVehicle }) => {
  const map = useMap();

  useEffect(() => {
    if (vehicles.length > 0) {
      const validVehicles = vehicles.filter(v => 
        v.Latitude && v.Longitude && 
        parseFloat(v.Latitude) !== 0 && parseFloat(v.Longitude) !== 0
      );

      if (validVehicles.length > 0) {
        const bounds = validVehicles.map(v => [
          parseFloat(v.Latitude), 
          parseFloat(v.Longitude)
        ]);
        map.fitBounds(bounds, { padding: [20, 20] });
      }
    }
  }, [vehicles, map]);

  useEffect(() => {
    if (selectedVehicle && selectedVehicle.Latitude && selectedVehicle.Longitude) {
      map.setView([
        parseFloat(selectedVehicle.Latitude),
        parseFloat(selectedVehicle.Longitude)
      ], 15);
    }
  }, [selectedVehicle, map]);

  return null;
};

// Vehicle marker component
const VehicleMarker = ({ vehicle, isSelected, onSelect }) => {
  const position = [parseFloat(vehicle.Latitude), parseFloat(vehicle.Longitude)];
  
  if (isNaN(position[0]) || isNaN(position[1])) {
    return null;
  }

  const formatLastUpdate = (timestamp) => {
    return new Date().toLocaleString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'MOVING': return '#4CAF50';
      case 'STOP': return '#FF9800';
      default: return '#F44336';
    }
  };

  return (
    <Marker
      position={position}
      icon={createVehicleIcon(vehicle.Status, isSelected)}
      eventHandlers={{
        click: () => onSelect(vehicle)
      }}
    >
      <Popup>
        <div style={{ minWidth: '250px' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>
            {vehicle.Vehicle_Name}
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '8px',
            fontSize: '14px'
          }}>
            <div><strong>Vehicle No:</strong></div>
            <div>{vehicle.Vehicle_No}</div>
            
            <div><strong>Status:</strong></div>
            <div style={{ 
              color: getStatusColor(vehicle.Status),
              fontWeight: 'bold'
            }}>
              {vehicle.Status}
            </div>
            
            <div><strong>Speed:</strong></div>
            <div>{vehicle.Speed} km/h</div>
            
            <div><strong>Location:</strong></div>
            <div>{vehicle.Location || 'Unknown'}</div>
            
            <div><strong>GPS:</strong></div>
            <div style={{
              color: vehicle.GPS === 'ON' ? '#4CAF50' : '#F44336'
            }}>
              {vehicle.GPS}
            </div>
            
            <div><strong>Ignition:</strong></div>
            <div style={{
              color: vehicle.IGN === 'ON' ? '#4CAF50' : '#F44336'
            }}>
              {vehicle.IGN}
            </div>
            
            <div><strong>Battery:</strong></div>
            <div style={{
              color: parseInt(vehicle.battery_percentage) < 20 ? '#F44336' : '#4CAF50'
            }}>
              {vehicle.battery_percentage}%
            </div>
          </div>
          
          <div style={{ 
            marginTop: '10px', 
            paddingTop: '10px', 
            borderTop: '1px solid #eee',
            fontSize: '12px',
            color: '#666'
          }}>
            Last Update: {formatLastUpdate()}
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

const FleetMap = ({ vehicles, selectedVehicle, onVehicleSelect }) => {
  const defaultCenter = [23.0225, 72.5714]; // Gujarat, India
  const defaultZoom = 10;

  // Create cluster icon
  const createClusterCustomIcon = (cluster) => {
    const count = cluster.getChildCount();
    const size = count < 10 ? 'small' : count < 100 ? 'medium' : 'large';
    
    return divIcon({
      html: \`<div style="
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: \${size === 'small' ? '12px' : size === 'medium' ? '14px' : '16px'};
        width: \${size === 'small' ? '30px' : size === 'medium' ? '40px' : '50px'};
        height: \${size === 'small' ? '30px' : size === 'medium' ? '40px' : '50px'};
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      ">\${count}</div>\`,
      className: 'custom-cluster-icon',
      iconSize: [
        size === 'small' ? 30 : size === 'medium' ? 40 : 50,
        size === 'small' ? 30 : size === 'medium' ? 40 : 50
      ]
    });
  };

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController vehicles={vehicles} selectedVehicle={selectedVehicle} />
        
        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createClusterCustomIcon}
          maxClusterRadius={50}
          spiderfyOnMaxZoom={true}
          showCoverageOnHover={false}
        >
          {vehicles.map((vehicle, index) => (
            <VehicleMarker
              key={\`\${vehicle.Vehicle_No}-\${index}\`}
              vehicle={vehicle}
              isSelected={selectedVehicle?.Vehicle_No === vehicle.Vehicle_No}
              onSelect={onVehicleSelect}
            />
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};

export default FleetMap;`,
          language: "JavaScript"
        }
      ],
      codeExamples: [
        {
          title: "Real-time Charts Component",
          language: "JavaScript",
          code: `// src/components/SpeedChart.js
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Typography, Box, Grid, Paper } from '@mui/material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const FleetAnalytics = ({ vehicles }) => {
  // Speed distribution data
  const speedData = {
    labels: ['0-20 km/h', '21-40 km/h', '41-60 km/h', '61-80 km/h', '80+ km/h'],
    datasets: [{
      label: 'Number of Vehicles',
      data: [
        vehicles.filter(v => parseFloat(v.Speed) <= 20).length,
        vehicles.filter(v => parseFloat(v.Speed) > 20 && parseFloat(v.Speed) <= 40).length,
        vehicles.filter(v => parseFloat(v.Speed) > 40 && parseFloat(v.Speed) <= 60).length,
        vehicles.filter(v => parseFloat(v.Speed) > 60 && parseFloat(v.Speed) <= 80).length,
        vehicles.filter(v => parseFloat(v.Speed) > 80).length,
      ],
      backgroundColor: [
        'rgba(76, 175, 80, 0.8)',
        'rgba(255, 193, 7, 0.8)',
        'rgba(255, 152, 0, 0.8)',
        'rgba(255, 87, 34, 0.8)',
        'rgba(244, 67, 54, 0.8)',
      ],
      borderColor: [
        'rgba(76, 175, 80, 1)',
        'rgba(255, 193, 7, 1)',
        'rgba(255, 152, 0, 1)',
        'rgba(255, 87, 34, 1)',
        'rgba(244, 67, 54, 1)',
      ],
      borderWidth: 2
    }]
  };

  // Status distribution for pie chart
  const statusCounts = vehicles.reduce((acc, vehicle) => {
    acc[vehicle.Status] = (acc[vehicle.Status] || 0) + 1;
    return acc;
  }, {});

  const statusData = {
    labels: Object.keys(statusCounts),
    datasets: [{
      data: Object.values(statusCounts),
      backgroundColor: [
        '#4CAF50', // MOVING - Green
        '#FF9800', // STOP - Orange  
        '#F44336', // Other - Red
        '#9E9E9E', // IDLE - Gray
      ],
      borderWidth: 2,
      borderColor: '#fff'
    }]
  };

  // Battery levels
  const batteryData = {
    labels: ['Critical (<20%)', 'Low (20-50%)', 'Good (50-80%)', 'Excellent (>80%)'],
    datasets: [{
      label: 'Battery Levels',
      data: [
        vehicles.filter(v => parseInt(v.battery_percentage) < 20).length,
        vehicles.filter(v => parseInt(v.battery_percentage) >= 20 && parseInt(v.battery_percentage) < 50).length,
        vehicles.filter(v => parseInt(v.battery_percentage) >= 50 && parseInt(v.battery_percentage) < 80).length,
        vehicles.filter(v => parseInt(v.battery_percentage) >= 80).length,
      ],
      backgroundColor: [
        'rgba(244, 67, 54, 0.8)',
        'rgba(255, 152, 0, 0.8)',
        'rgba(255, 193, 7, 0.8)',
        'rgba(76, 175, 80, 0.8)',
      ]
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed * 100) / total).toFixed(1);
            return \`\${context.label}: \${context.parsed} (\${percentage}%)\`;
          }
        }
      }
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '400px' }}>
          <Typography variant="h6" gutterBottom>
            Speed Distribution
          </Typography>
          <Box sx={{ height: '320px' }}>
            <Bar data={speedData} options={chartOptions} />
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '400px' }}>
          <Typography variant="h6" gutterBottom>
            Vehicle Status
          </Typography>
          <Box sx={{ height: '320px' }}>
            <Doughnut data={statusData} options={pieOptions} />
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '400px' }}>
          <Typography variant="h6" gutterBottom>
            Battery Levels
          </Typography>
          <Box sx={{ height: '320px' }}>
            <Bar data={batteryData} options={chartOptions} />
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '400px' }}>
          <Typography variant="h6" gutterBottom>
            Fleet Summary
          </Typography>
          <Box sx={{ p: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box textAlign="center">
                  <Typography variant="h3" color="primary">
                    {vehicles.length}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Total Vehicles
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box textAlign="center">
                  <Typography variant="h3" color="success.main">
                    {vehicles.filter(v => v.Status === 'MOVING').length}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Active
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box textAlign="center">
                  <Typography variant="h3" color="warning.main">
                    {vehicles.filter(v => v.GPS === 'OFF').length}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    GPS Offline
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box textAlign="center">
                  <Typography variant="h3" color="info.main">
                    {(vehicles.filter(v => v.Status === 'MOVING').length / vehicles.length * 100).toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Utilization
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default FleetAnalytics;`,
          description: "Comprehensive analytics dashboard with real-time charts showing speed distribution, vehicle status, battery levels, and fleet summary statistics."
        }
      ],
      tips: [
        "Use React.memo and useMemo for performance optimization with large vehicle datasets",
        "Implement virtual scrolling for vehicle lists with hundreds of vehicles",
        "Add offline support using service workers and IndexedDB for data caching",
        "Use WebSocket connections for real-time updates instead of polling when possible",
        "Implement responsive design with CSS Grid and Flexbox for mobile compatibility",
        "Add keyboard shortcuts and accessibility features for better user experience",
        "Use React Context or Redux for complex state management across components",
        "Implement lazy loading for charts and maps to improve initial load time",
        "Add error boundaries to handle component failures gracefully",
        "Use environment variables for configuration and API endpoints"
      ],
      troubleshooting: [
        {
          issue: "Map performance degrades with many vehicles",
          solution: "Implement clustering for markers, use virtualization for large datasets, and only render vehicles within the current viewport bounds."
        },
        {
          issue: "Charts not updating with new data",
          solution: "Ensure proper key props for Chart.js components and use forceUpdate when necessary. Check data structure consistency."
        },
        {
          issue: "Memory leaks in real-time dashboard",
          solution: "Properly clean up intervals, WebSocket connections, and event listeners in useEffect cleanup functions. Use React DevTools Profiler to identify leaks."
        },
        {
          issue: "Dashboard becomes unresponsive on mobile",
          solution: "Implement responsive design with proper breakpoints, reduce animation complexity, and use touch-friendly UI elements with adequate spacing."
        },
        {
          issue: "API calls failing intermittently",
          solution: "Add retry logic with exponential backoff, implement proper error handling, and use cached data during network failures."
        }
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
                onClick={() => setIsDeveloperFormOpen(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Get API Access
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/brochures/onSAT-API-Documentation.pdf';
                  link.download = 'onSAT-API-Documentation.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="h-4 w-4 mr-2" />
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
              <TabsTrigger value="fields">Data Fields</TabsTrigger>
            </TabsList>

            <TabsContent value="endpoints">
              <div className="space-y-4">
                {endpoints.map((endpoint, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <Badge className="bg-green-100 text-green-800">
                            {endpoint.method}
                          </Badge>
                          <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono break-all">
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
                <TabsList className="grid w-full grid-cols-4 mb-6">
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="php">PHP</TabsTrigger>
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

            <TabsContent value="fields">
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
                      <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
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
            {integrationGuides.map((guide, index) => {
              const guideIds = ['fleet-management', 'mobile-app', 'business-intelligence', 'custom-dashboard'];
              return (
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
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => openGuideDialog(guideIds[index])}
                    >
                      View Guide
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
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
                <Button variant="outline" onClick={() => setIsApiConsoleOpen(true)}>Open Console</Button>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Book className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Documentation</h3>
                <p className="text-gray-600 mb-4">Download comprehensive API documentation and pricing guide</p>
                <Button 
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = '/brochures/onSAT-API-Documentation.pdf';
                    link.download = 'onSAT-API-Documentation.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download API Docs
                </Button>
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
              onClick={() => setIsDeveloperFormOpen(true)}
            >
              Get API Key
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary bg-[#991818]">
              Contact Developer Support
            </Button>
          </div>
        </div>
      </section>

      {/* Zoho Form Dialog */}
      <DeveloperForm open={isDeveloperFormOpen} onOpenChange={setIsDeveloperFormOpen} />
      
      {/* Integration Guide Dialog */}
      <IntegrationGuideDialog 
        open={isGuideDialogOpen} 
        onOpenChange={setIsGuideDialogOpen}
        guide={selectedGuide}
      />
      
      {/* API Testing Console */}
      <ApiTestingConsole 
        open={isApiConsoleOpen} 
        onOpenChange={setIsApiConsoleOpen}
      />
    </div>
  );
}