import { useEffect, useRef } from "react";
import { globalOffices } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { MapPin } from "lucide-react";

const WorldMapSection = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  useInViewAnimation('.map-item');

  // Helper function to get country flag emoji
  const getCountryFlag = (countryName: string) => {
    switch (countryName) {
      case 'USA':
        return '🇺🇸';
      case 'Canada':
        return '🇨🇦';
      case 'South Africa':
        return '🇿🇦';
      case 'Cameroon':
        return '🇨🇲';
      case 'Ivory Coast':
        return '🇨🇮';
      case 'Gabon':
        return '🇬🇦';
      case 'Congo':
        return '🇨🇬';
      case 'Dubai, UAE':
      case 'UAE':
        return '🇦🇪';
      default:
        return '🏳️';
    }
  };

  // Define custom marker positions for OpenStreetMap - adjusted for zoom level 2
  const customLocations = [
    { name: 'USA', x: 25, y: 40 },
    { name: 'Canada', x: 22, y: 30 },
    { name: 'South Africa', x: 53, y: 72 },
    { name: 'Cameroon', x: 48, y: 58 },
    { name: 'Ivory Coast', x: 43, y: 58 },
    { name: 'Gabon', x: 48, y: 62 },
    { name: 'Congo', x: 49, y: 61 },
    { name: 'Dubai, UAE', x: 59, y: 48 }
  ];

  useEffect(() => {
    // Clear previous content (important for hot reloading)
    if (mapRef.current) {
      mapRef.current.innerHTML = '';
    }
    
    if (!mapRef.current) return;
    
    // Create world map container
    const mapContainer = document.createElement('div');
    mapContainer.className = "relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-b from-blue-50 to-blue-100";
    
    // Create an iframe to embed OpenStreetMap with zoom level 15
    const mapIframe = document.createElement('iframe');
    mapIframe.width = "100%";
    mapIframe.height = "100%";
    mapIframe.frameBorder = "0";
    mapIframe.scrolling = "no";
    mapIframe.marginHeight = "0";
    mapIframe.marginWidth = "0";
    
    // Setting zoom level to 2 for better geographical alignment with markers
    mapIframe.src = "https://www.openstreetmap.org/export/embed.html?bbox=-160%2C-60%2C160%2C80&amp;layer=mapnik&amp;marker=0%2C0&amp;zoom=2";
    
    mapIframe.style.border = "none";
    mapIframe.style.borderRadius = "8px";
    mapContainer.appendChild(mapIframe);
    
    // Add custom positioned markers
    customLocations.forEach((location) => {
      const markerElement = document.createElement('div');
      markerElement.className = 'absolute z-10';
      
      // Use percentage positioning for better responsiveness
      markerElement.style.left = `${location.x}%`;
      markerElement.style.top = `${location.y}%`;
      
      markerElement.innerHTML = `
        <div class="relative flex flex-col items-center">
          <div class="text-blue-400">
            <div class="w-3 h-3 rounded-full bg-blue-400 animate-ping absolute top-1 left-1 opacity-75"></div>
            <div class="w-5 h-5 rounded-full bg-white flex items-center justify-center">
              <div class="w-3 h-3 rounded-full bg-blue-500"></div>
            </div>
          </div>
          <div class="mt-1 bg-white/90 text-blue-900 text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap font-medium">
            ${location.name}
          </div>
        </div>
      `;
      
      mapContainer.appendChild(markerElement);
    });
    
    // Add subtle glow effects
    const glowEffect = document.createElement('div');
    glowEffect.className = "absolute inset-0 bg-gradient-to-r from-blue-400/5 to-blue-700/5 rounded-lg";
    mapContainer.appendChild(glowEffect);
    
    // Connection lines between locations
    const connectLocations = () => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '100%');
      svg.setAttribute('height', '100%');
      svg.setAttribute('class', 'absolute inset-0 z-0');
      
      // Connect related locations
      const connections = [
        { from: 'USA', to: 'Canada' },
        { from: 'USA', to: 'Dubai, UAE' },
        { from: 'South Africa', to: 'Cameroon' },
        { from: 'South Africa', to: 'Ivory Coast' },
        { from: 'South Africa', to: 'Gabon' },
        { from: 'South Africa', to: 'Congo' },
        { from: 'Dubai, UAE', to: 'South Africa' }
      ];
      
      connections.forEach(connection => {
        const fromLocation = customLocations.find(loc => loc.name === connection.from);
        const toLocation = customLocations.find(loc => loc.name === connection.to);
        
        if (fromLocation && toLocation) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          
          // Create a curved line between the two points
          const startX = fromLocation.x;
          const startY = fromLocation.y;
          const endX = toLocation.x;
          const endY = toLocation.y;
          
          // Control point for curve
          const midX = (startX + endX) / 2;
          const midY = Math.min(startY, endY) - 10; // Curve upward
          
          const pathData = `M${startX},${startY} Q${midX},${midY} ${endX},${endY}`;
          
          line.setAttribute('d', pathData);
          line.setAttribute('stroke', 'rgba(147, 197, 253, 0.3)'); // blue-300 with opacity
          line.setAttribute('stroke-width', '1');
          line.setAttribute('fill', 'none');
          line.setAttribute('stroke-dasharray', '3,3'); // Dotted line
          
          svg.appendChild(line);
        }
      });
      
      return svg;
    };
    
    mapContainer.appendChild(connectLocations());
    
    mapRef.current.appendChild(mapContainer);
    
  }, []);

  return (
    <section id="global-presence" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 map-item opacity-0 text-blue-900">Global Presence</h2>
          <p className="text-lg text-blue-700 map-item opacity-0">
            onSAT operates across the globe with offices in strategic locations to provide worldwide coverage and support
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12 map-item opacity-0">
          <div ref={mapRef} className="relative w-full h-[400px] overflow-hidden rounded-lg">
            {/* Dotted world map will be generated here by useEffect */}
            <div className="absolute inset-0 bg-blue-900 animate-pulse flex items-center justify-center">
              <p className="text-blue-100">Loading world map...</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 map-item opacity-0">
          {globalOffices.map((region, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-blue-100">
              <h3 className="text-xl font-bold mb-4 text-blue-900 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                {region.region}
              </h3>
              <ul className="space-y-3">
                {region.locations.map((location, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-blue-800">
                    <span className="text-xl">{getCountryFlag(location)}</span>
                    <span className="font-medium">{location}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorldMapSection;