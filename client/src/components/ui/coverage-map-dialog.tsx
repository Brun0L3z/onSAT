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
              <div className="relative bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-8 text-white min-h-[400px]">
                {/* World Map SVG */}
                <svg
                  viewBox="0 0 1000 500"
                  className="w-full h-full"
                  style={{ maxHeight: '400px' }}
                >
                  {/* Simplified world map paths */}
                  {/* North America */}
                  <path
                    d="M100,80 L250,70 L280,120 L270,180 L200,190 L150,160 L100,140 Z"
                    fill={selectedRegion === 'North America' ? '#60A5FA' : '#3B82F6'}
                    stroke="#1E40AF"
                    strokeWidth="1"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedRegion(selectedRegion === 'North America' ? null : 'North America')}
                  />
                  {/* Europe */}
                  <path
                    d="M450,80 L520,70 L550,100 L540,140 L480,150 L450,120 Z"
                    fill={selectedRegion === 'Europe' ? '#34D399' : '#10B981'}
                    stroke="#059669"
                    strokeWidth="1"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedRegion(selectedRegion === 'Europe' ? null : 'Europe')}
                  />
                  {/* Asia */}
                  <path
                    d="M550,80 L750,70 L800,120 L780,180 L700,190 L600,170 L550,130 Z"
                    fill={selectedRegion === 'Asia Pacific' ? '#A78BFA' : '#8B5CF6'}
                    stroke="#7C3AED"
                    strokeWidth="1"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedRegion(selectedRegion === 'Asia Pacific' ? null : 'Asia Pacific')}
                  />
                  {/* Africa */}
                  <path
                    d="M450,200 L550,190 L580,280 L550,350 L480,360 L450,300 Z"
                    fill={selectedRegion === 'Africa' ? '#F87171' : '#EF4444'}
                    stroke="#DC2626"
                    strokeWidth="1"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedRegion(selectedRegion === 'Africa' ? null : 'Africa')}
                  />
                  {/* South America */}
                  <path
                    d="M250,220 L350,210 L380,300 L350,380 L280,370 L250,320 Z"
                    fill={selectedRegion === 'Latin America' ? '#FBBF24' : '#F59E0B'}
                    stroke="#D97706"
                    strokeWidth="1"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedRegion(selectedRegion === 'Latin America' ? null : 'Latin America')}
                  />
                  {/* Australia */}
                  <path
                    d="M750,300 L850,290 L870,330 L850,360 L770,350 Z"
                    fill={selectedRegion === 'Oceania' ? '#A78BFA' : '#8B5CF6'}
                    stroke="#7C3AED"
                    strokeWidth="1"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedRegion(selectedRegion === 'Oceania' ? null : 'Oceania')}
                  />

                  {/* Satellite indicators */}
                  <g>
                    {/* Satellite icons */}
                    <circle cx="200" cy="50" r="4" fill="#FEF3C7" className="animate-pulse" />
                    <circle cx="500" cy="40" r="4" fill="#FEF3C7" className="animate-pulse" />
                    <circle cx="700" cy="60" r="4" fill="#FEF3C7" className="animate-pulse" />
                    <circle cx="350" cy="150" r="4" fill="#FEF3C7" className="animate-pulse" />
                    <circle cx="600" cy="250" r="4" fill="#FEF3C7" className="animate-pulse" />
                  </g>

                  {/* Coverage area indicators */}
                  <g opacity="0.3">
                    <circle cx="200" cy="50" r="80" fill="none" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="5,5" className="animate-pulse" />
                    <circle cx="500" cy="40" r="80" fill="none" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="5,5" className="animate-pulse" />
                    <circle cx="700" cy="60" r="80" fill="none" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="5,5" className="animate-pulse" />
                  </g>
                </svg>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
                    <span className="text-sm">Active Satellites</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-yellow-300 rounded-full"></div>
                    <span className="text-sm">Coverage Area</span>
                  </div>
                </div>

                {/* Click instruction */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                  <span className="text-sm">Click on regions for details</span>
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