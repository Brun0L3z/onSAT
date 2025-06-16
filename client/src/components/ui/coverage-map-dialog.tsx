import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Satellite, Signal, Globe, Zap } from 'lucide-react';

interface CoverageMapDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const coverageData = [
  { region: 'North America', countries: 23, coverage: 99.8, color: '#3B82F6' },
  { region: 'Europe', countries: 44, coverage: 99.9, color: '#10B981' },
  { region: 'Asia Pacific', countries: 56, coverage: 99.5, color: '#8B5CF6' },
  { region: 'Latin America', countries: 33, coverage: 98.9, color: '#F59E0B' },
  { region: 'Africa', countries: 54, coverage: 97.8, color: '#EF4444' },
  { region: 'Middle East', countries: 18, coverage: 99.2, color: '#EC4899' },
];

const networkTypes = [
  { type: '2G', description: 'Basic connectivity for IoT devices', available: true },
  { type: '3G', description: 'Enhanced data transmission', available: true },
  { type: '4G/LTE', description: 'High-speed data and voice', available: true },
  { type: '5G', description: 'Ultra-low latency communications', available: true },
  { type: 'NB-IoT', description: 'Narrowband IoT for sensors', available: true },
  { type: 'Satellite', description: 'Global coverage including remote areas', available: true },
];

export function CoverageMapDialog({ open, onOpenChange }: CoverageMapDialogProps) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Satellite className="h-6 w-6 text-primary" />
            Global Satellite Coverage Network
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Coverage Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-primary">228</div>
              <div className="text-sm text-gray-600">Countries Covered</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">99.1%</div>
              <div className="text-sm text-gray-600">Global Coverage</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-600">Availability</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">&lt;1.5s</div>
              <div className="text-sm text-gray-600">Max Latency</div>
            </div>
          </div>

          {/* Interactive World Map */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="relative rounded-lg overflow-hidden">
                {/* World Map Image with Overlay */}
                <div className="relative">
                  <img 
                    src="https://ultravioletsim.com/wp-content/uploads/2021/07/world-map.png" 
                    alt="Global Coverage Map"
                    className="w-full h-auto max-h-[400px] object-cover"
                  />
                  
                  {/* Interactive Overlay */}
                  <div className="absolute inset-0">
                    {/* Clickable regions - positioned over the map */}
                    {/* North America */}
                    <div 
                      className="absolute cursor-pointer hover:bg-blue-500/20 transition-colors rounded-lg"
                      style={{ 
                        left: '8%', 
                        top: '15%', 
                        width: '20%', 
                        height: '35%' 
                      }}
                      onClick={() => setSelectedRegion(selectedRegion === 'North America' ? null : 'North America')}
                      title="North America - Click for details"
                    ></div>
                    
                    {/* Europe */}
                    <div 
                      className="absolute cursor-pointer hover:bg-green-500/20 transition-colors rounded-lg"
                      style={{ 
                        left: '45%', 
                        top: '18%', 
                        width: '15%', 
                        height: '25%' 
                      }}
                      onClick={() => setSelectedRegion(selectedRegion === 'Europe' ? null : 'Europe')}
                      title="Europe - Click for details"
                    ></div>
                    
                    {/* Asia */}
                    <div 
                      className="absolute cursor-pointer hover:bg-purple-500/20 transition-colors rounded-lg"
                      style={{ 
                        left: '55%', 
                        top: '15%', 
                        width: '35%', 
                        height: '40%' 
                      }}
                      onClick={() => setSelectedRegion(selectedRegion === 'Asia Pacific' ? null : 'Asia Pacific')}
                      title="Asia Pacific - Click for details"
                    ></div>
                    
                    {/* Africa */}
                    <div 
                      className="absolute cursor-pointer hover:bg-red-500/20 transition-colors rounded-lg"
                      style={{ 
                        left: '42%', 
                        top: '40%', 
                        width: '18%', 
                        height: '40%' 
                      }}
                      onClick={() => setSelectedRegion(selectedRegion === 'Africa' ? null : 'Africa')}
                      title="Africa - Click for details"
                    ></div>
                    
                    {/* South America */}
                    <div 
                      className="absolute cursor-pointer hover:bg-yellow-500/20 transition-colors rounded-lg"
                      style={{ 
                        left: '22%', 
                        top: '50%', 
                        width: '15%', 
                        height: '35%' 
                      }}
                      onClick={() => setSelectedRegion(selectedRegion === 'Latin America' ? null : 'Latin America')}
                      title="Latin America - Click for details"
                    ></div>
                    
                    {/* Australia/Oceania */}
                    <div 
                      className="absolute cursor-pointer hover:bg-purple-500/20 transition-colors rounded-lg"
                      style={{ 
                        left: '78%', 
                        top: '65%', 
                        width: '12%', 
                        height: '15%' 
                      }}
                      onClick={() => setSelectedRegion(selectedRegion === 'Oceania' ? null : 'Oceania')}
                      title="Oceania - Click for details"
                    ></div>

                    {/* Satellite indicators */}
                    <div className="absolute top-2 left-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg"></div>
                    <div className="absolute top-4 left-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg"></div>
                    <div className="absolute top-6 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg"></div>
                    <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg"></div>
                    <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg"></div>

                    {/* Coverage area rings */}
                    <div className="absolute top-2 left-20 w-16 h-16 border-2 border-yellow-400/50 rounded-full animate-ping pointer-events-none"></div>
                    <div className="absolute top-4 left-1/2 w-16 h-16 border-2 border-yellow-400/50 rounded-full animate-ping pointer-events-none"></div>
                    <div className="absolute top-6 right-20 w-16 h-16 border-2 border-yellow-400/50 rounded-full animate-ping pointer-events-none"></div>
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-800">Active Satellites</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-yellow-400 rounded-full"></div>
                    <span className="text-sm text-gray-800">Coverage Area</span>
                  </div>
                </div>

                {/* Click instruction */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <span className="text-sm text-gray-800">Click on regions for details</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regional Coverage Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coverageData.map((region) => (
              <Card 
                key={region.region} 
                className={`border-0 shadow-lg cursor-pointer transition-all duration-200 ${
                  selectedRegion === region.region ? 'ring-2 ring-primary' : 'hover:shadow-xl'
                }`}
                onClick={() => setSelectedRegion(selectedRegion === region.region ? null : region.region)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{region.region}</h3>
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: region.color }}
                    ></div>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Countries:</span>
                      <span className="font-medium">{region.countries}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Coverage:</span>
                      <span className="font-medium text-green-600">{region.coverage}%</span>
                    </div>
                  </div>
                  {selectedRegion === region.region && (
                    <div className="mt-3 pt-3 border-t">
                      <Badge className="bg-primary/10 text-primary">
                        Full satellite coverage available
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Network Types */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Signal className="h-5 w-5 text-primary" />
                Available Network Technologies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {networkTypes.map((network) => (
                  <div key={network.type} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      {network.available ? (
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      ) : (
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{network.type}</div>
                      <div className="text-sm text-gray-600">{network.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button className="bg-primary hover:bg-primary/90">
              <Globe className="h-4 w-4 mr-2" />
              Get Coverage Quote
            </Button>
            <Button variant="outline">
              <Zap className="h-4 w-4 mr-2" />
              Test Coverage in Your Area
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}