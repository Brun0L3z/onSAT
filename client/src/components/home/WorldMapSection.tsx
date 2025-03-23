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

  // Define custom marker positions for better placement
  const customLocations = [
    { name: 'USA', x: 22, y: 41 },
    { name: 'Canada', x: 22, y: 33 },
    { name: 'South Africa', x: 55, y: 72 },
    { name: 'Cameroon', x: 50, y: 55 },
    { name: 'Ivory Coast', x: 47, y: 54 },
    { name: 'Gabon', x: 50, y: 59 },
    { name: 'Congo', x: 52, y: 57 },
    { name: 'Dubai, UAE', x: 59, y: 48 }
  ];

  useEffect(() => {
    // Clear previous content (important for hot reloading)
    if (mapRef.current) {
      mapRef.current.innerHTML = '';
    }
    
    if (!mapRef.current) return;
    
    // Use the specified world map
    const mapContainer = document.createElement('div');
    mapContainer.className = "relative w-full h-full";
    
    const mapImage = document.createElement('img');
    mapImage.src = "https://static.vecteezy.com/system/resources/previews/002/464/179/original/world-map-dark-blue-background-free-vector.jpg";
    mapImage.className = "w-full h-full object-cover rounded-lg";
    mapContainer.appendChild(mapImage);
    
    mapRef.current.appendChild(mapContainer);
    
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
    
    // Add pulsing effect for map
    const glowEffect = document.createElement('div');
    glowEffect.className = "absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent rounded-lg";
    mapContainer.appendChild(glowEffect);
    
  }, []);

  return (
    <section id="global-presence" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 map-item opacity-0 text-blue-900">Global Presence</h2>
          <p className="text-lg text-blue-700 map-item opacity-0">
            onSAT operates across the globe with offices in strategic locations to provide seamless service to our clients
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12 map-item opacity-0">
          <div ref={mapRef} className="relative w-full h-[400px] overflow-hidden rounded-lg">
            {/* Map will be rendered here by useEffect */}
            <div className="absolute inset-0 bg-blue-100 animate-pulse flex items-center justify-center">
              <p className="text-blue-500">Loading map...</p>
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