import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, CheckCircle, Copy, Play, Save, Download, Eye, EyeOff, Code, Clock, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ApiTestingConsoleProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ApiRequest {
  serverIp: string;
  username: string;
  password: string;
  company: string;
  endpoint: string;
  method: string;
}

interface ApiResponse {
  status: number;
  statusText: string;
  data: any;
  headers: Record<string, string>;
  timing: number;
  error?: string;
}

export function ApiTestingConsole({ open, onOpenChange }: ApiTestingConsoleProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [request, setRequest] = useState<ApiRequest>({
    serverIp: '',
    username: '',
    password: '',
    company: '',
    endpoint: 'getLiveData',
    method: 'GET'
  });
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [history, setHistory] = useState<Array<{ request: ApiRequest; response: ApiResponse; timestamp: Date }>>([]);
  const responseRef = useRef<HTMLTextAreaElement>(null);

  const predefinedEndpoints = [
    {
      name: 'Get Live Vehicle Data',
      endpoint: 'getLiveData',
      description: 'Retrieve real-time vehicle tracking data',
      method: 'GET'
    },
    {
      name: 'Get Vehicle History',
      endpoint: 'getVehicleHistory',
      description: 'Get historical vehicle data (if available)',
      method: 'GET'
    }
  ];

  const buildApiUrl = () => {
    const baseUrl = `http://${request.serverIp}/webservice`;
    const params = new URLSearchParams({
      token: request.endpoint,
      user: request.username,
      pass: request.password,
      company: request.company,
      format: 'json'
    });
    return `${baseUrl}?${params.toString()}`;
  };

  const executeRequest = async () => {
    if (!request.serverIp || !request.username || !request.password || !request.company) {
      toast({
        title: "Missing Parameters",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    const startTime = Date.now();

    try {
      const url = buildApiUrl();
      const response = await fetch(url, {
        method: request.method,
        headers: {
          'User-Agent': 'onSAT-API-Console/1.0',
          'Accept': 'application/json'
        }
      });

      const timing = Date.now() - startTime;
      const responseHeaders: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      let responseData;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        const textData = await response.text();
        // Try to parse as JSON anyway
        try {
          responseData = JSON.parse(textData);
        } catch {
          responseData = textData;
        }
      }

      const apiResponse: ApiResponse = {
        status: response.status,
        statusText: response.statusText,
        data: responseData,
        headers: responseHeaders,
        timing
      };

      setResponse(apiResponse);
      
      // Add to history
      setHistory(prev => [{
        request: { ...request },
        response: apiResponse,
        timestamp: new Date()
      }, ...prev.slice(0, 9)]); // Keep last 10 requests

      toast({
        title: "Request Completed",
        description: `Status: ${response.status} | Time: ${timing}ms`,
        variant: response.ok ? "default" : "destructive"
      });

    } catch (error) {
      const timing = Date.now() - startTime;
      const errorResponse: ApiResponse = {
        status: 0,
        statusText: 'Network Error',
        data: null,
        headers: {},
        timing,
        error: error instanceof Error ? error.message : 'Unknown error'
      };

      setResponse(errorResponse);
      
      toast({
        title: "Request Failed",
        description: error instanceof Error ? error.message : 'Unknown error',
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to Clipboard",
      description: "Content copied successfully"
    });
  };

  const generateCodeSnippet = (language: string) => {
    const url = buildApiUrl();
    
    switch (language) {
      case 'javascript':
        return `// JavaScript/Node.js
const response = await fetch('${url}', {
  method: '${request.method}',
  headers: {
    'User-Agent': 'YourApp/1.0',
    'Accept': 'application/json'
  }
});

const data = await response.json();
console.log(data);`;

      case 'python':
        return `# Python
import requests

response = requests.get('${url}', headers={
    'User-Agent': 'YourApp/1.0',
    'Accept': 'application/json'
})

data = response.json()
print(data)`;

      case 'curl':
        return `# cURL
curl -X ${request.method} \\
  -H "User-Agent: YourApp/1.0" \\
  -H "Accept: application/json" \\
  "${url}"`;

      case 'php':
        return `<?php
// PHP
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, '${url}');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'User-Agent: YourApp/1.0',
    'Accept: application/json'
]);

$response = curl_exec($ch);
$data = json_decode($response, true);
curl_close($ch);

print_r($data);
?>`;

      default:
        return url;
    }
  };

  const formatJsonResponse = (data: any) => {
    try {
      return JSON.stringify(data, null, 2);
    } catch {
      return String(data);
    }
  };

  const downloadResponse = () => {
    if (!response) return;
    
    const content = formatJsonResponse(response.data);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onsat-api-response-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const loadFromHistory = (historyItem: typeof history[0]) => {
    setRequest(historyItem.request);
    setResponse(historyItem.response);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Code className="h-5 w-5" />
            onSAT API Testing Console
          </DialogTitle>
          <DialogDescription>
            Test onSAT API endpoints in real-time with live data and generate code snippets for your applications.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Tabs defaultValue="request" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="request">Request</TabsTrigger>
              <TabsTrigger value="response">Response</TabsTrigger>
              <TabsTrigger value="code">Code Generator</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="request" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>API Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="serverIp">Server IP *</Label>
                      <Input
                        id="serverIp"
                        placeholder="e.g., 192.168.1.100"
                        value={request.serverIp}
                        onChange={(e) => setRequest(prev => ({ ...prev, serverIp: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name *</Label>
                      <Input
                        id="company"
                        placeholder="Your company name"
                        value={request.company}
                        onChange={(e) => setRequest(prev => ({ ...prev, company: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username">Username *</Label>
                      <Input
                        id="username"
                        placeholder="Your onSAT username"
                        value={request.username}
                        onChange={(e) => setRequest(prev => ({ ...prev, username: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password *</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Your onSAT password"
                          value={request.password}
                          onChange={(e) => setRequest(prev => ({ ...prev, password: e.target.value }))}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <Label>Endpoint Selection</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {predefinedEndpoints.map((endpoint, index) => (
                        <Card 
                          key={index} 
                          className={`cursor-pointer transition-colors ${
                            request.endpoint === endpoint.endpoint 
                              ? 'border-primary bg-primary/5' 
                              : 'hover:border-primary/50'
                          }`}
                          onClick={() => setRequest(prev => ({ 
                            ...prev, 
                            endpoint: endpoint.endpoint,
                            method: endpoint.method 
                          }))}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{endpoint.name}</h4>
                              <Badge variant="outline">{endpoint.method}</Badge>
                            </div>
                            <p className="text-sm text-gray-600">{endpoint.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      <strong>Generated URL:</strong> <code className="bg-gray-100 px-2 py-1 rounded text-xs break-all">
                        {buildApiUrl()}
                      </code>
                    </div>
                    <Button 
                      onClick={executeRequest} 
                      disabled={isLoading}
                      className="ml-4"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Testing...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Test API
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="response" className="space-y-4">
              {response ? (
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Response Details</span>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={response.status >= 200 && response.status < 300 ? "default" : "destructive"}
                          >
                            {response.status} {response.statusText}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {response.timing}ms
                          </Badge>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-semibold">Response Headers</Label>
                          <div className="mt-2 bg-gray-50 p-3 rounded text-xs">
                            {Object.entries(response.headers).map(([key, value]) => (
                              <div key={key} className="flex">
                                <span className="font-mono text-blue-600 min-w-[120px]">{key}:</span>
                                <span className="font-mono text-gray-700">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm font-semibold">Response Status</Label>
                            <div className="flex items-center gap-1">
                              {response.status >= 200 && response.status < 300 ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <AlertCircle className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          </div>
                          <div className="text-sm space-y-1">
                            <div>Status: <code>{response.status} {response.statusText}</code></div>
                            <div>Time: <code>{response.timing}ms</code></div>
                            {response.error && (
                              <div className="text-red-600">Error: <code>{response.error}</code></div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        Response Body
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(formatJsonResponse(response.data))}
                          >
                            <Copy className="h-4 w-4 mr-1" />
                            Copy
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={downloadResponse}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        ref={responseRef}
                        value={formatJsonResponse(response.data)}
                        readOnly
                        className="min-h-[400px] font-mono text-sm"
                      />
                    </CardContent>
                  </Card>

                  {response.data && typeof response.data === 'object' && response.data.root?.VehicleData && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Vehicle Data Summary</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div className="bg-blue-50 p-3 rounded">
                            <div className="text-2xl font-bold text-blue-600">
                              {response.data.root.VehicleData.length}
                            </div>
                            <div className="text-sm text-gray-600">Total Vehicles</div>
                          </div>
                          <div className="bg-green-50 p-3 rounded">
                            <div className="text-2xl font-bold text-green-600">
                              {response.data.root.VehicleData.filter((v: any) => v.Status === 'MOVING').length}
                            </div>
                            <div className="text-sm text-gray-600">Moving</div>
                          </div>
                          <div className="bg-orange-50 p-3 rounded">
                            <div className="text-2xl font-bold text-orange-600">
                              {response.data.root.VehicleData.filter((v: any) => v.Status === 'STOP').length}
                            </div>
                            <div className="text-sm text-gray-600">Stopped</div>
                          </div>
                          <div className="bg-red-50 p-3 rounded">
                            <div className="text-2xl font-bold text-red-600">
                              {response.data.root.VehicleData.filter((v: any) => v.GPS === 'OFF').length}
                            </div>
                            <div className="text-sm text-gray-600">GPS Offline</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex items-center justify-center h-64">
                    <div className="text-center text-gray-500">
                      <Zap className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No response yet. Execute a request to see results here.</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="code" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Code Generator</CardTitle>
                  <p className="text-sm text-gray-600">
                    Generate code snippets for your applications based on current API configuration.
                  </p>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="javascript" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                      <TabsTrigger value="python">Python</TabsTrigger>
                      <TabsTrigger value="curl">cURL</TabsTrigger>
                      <TabsTrigger value="php">PHP</TabsTrigger>
                    </TabsList>

                    {['javascript', 'python', 'curl', 'php'].map((lang) => (
                      <TabsContent key={lang} value={lang}>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Label className="text-sm font-semibold capitalize">{lang} Code</Label>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(generateCodeSnippet(lang))}
                            >
                              <Copy className="h-4 w-4 mr-1" />
                              Copy Code
                            </Button>
                          </div>
                          <Textarea
                            value={generateCodeSnippet(lang)}
                            readOnly
                            className="min-h-[200px] font-mono text-sm"
                          />
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Request History</CardTitle>
                  <p className="text-sm text-gray-600">
                    Last 10 API requests with their responses and timing information.
                  </p>
                </CardHeader>
                <CardContent>
                  {history.length > 0 ? (
                    <div className="space-y-3">
                      {history.map((item, index) => (
                        <Card key={index} className="cursor-pointer hover:bg-gray-50 transition-colors">
                          <CardContent className="p-4" onClick={() => loadFromHistory(item)}>
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-semibold">
                                  {item.request.endpoint} - {item.request.company}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {item.timestamp.toLocaleString()}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge 
                                  variant={item.response.status >= 200 && item.response.status < 300 ? "default" : "destructive"}
                                >
                                  {item.response.status}
                                </Badge>
                                <Badge variant="outline">
                                  {item.response.timing}ms
                                </Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 py-8">
                      <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>No request history yet. Execute some API calls to see them here.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}