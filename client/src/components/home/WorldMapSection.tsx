import { useEffect, useRef } from "react";
import { globalOffices } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";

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

  useEffect(() => {
    if (!mapRef.current) return;
    
    // Use the world map with blue dots as requested
    const mapImage = document.createElement('img');
    mapImage.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_%28blue_dots%29.svg/2560px-World_map_%28blue_dots%29.svg.png";
    mapImage.className = "w-full h-full object-cover";
    mapRef.current.appendChild(mapImage);
    
    // Calculate container dimensions
    const width = mapRef.current.clientWidth;
    const height = mapRef.current.clientHeight;
    
    // Add location markers
    globalOffices.forEach(region => {
      region.coordinates.forEach((coord, index) => {
        const locationName = region.locations[index];
        
        // Convert geo coordinates to container space - this is a simplified conversion
        const x = (coord.lng + 180) * (width / 360);
        const y = (90 - coord.lat) * (height / 180);
        
        const markerElement = document.createElement('div');
        markerElement.className = 'absolute flex flex-col items-center';
        markerElement.style.left = `${x}px`;
        markerElement.style.top = `${y}px`;
        markerElement.style.transform = 'translate(-50%, -100%)';
        markerElement.innerHTML = `
          <div class="text-blue-500 animate-pulse">
            <div class="w-4 h-4 rounded-full bg-blue-500 animate-ping absolute"></div>
            <div class="w-4 h-4 rounded-full bg-blue-500"></div>
          </div>
          <div class="mt-1 bg-navy-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap shadow-lg">
            ${locationName}
          </div>
        `;
        
        if (mapRef.current) {
          mapRef.current.appendChild(markerElement);
        }
      });
    });
  }, []);

  return (
    <section id="global-presence" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 map-item opacity-0">Global Presence</h2>
          <p className="text-lg text-gray-600 map-item opacity-0">
            onSAT operates across the globe with offices in strategic locations to provide seamless service to our clients
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 map-item opacity-0">
          <div ref={mapRef} className="relative w-full h-[500px] overflow-hidden">
            {/* Map will be rendered here by useEffect */}
            <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
              Loading map...
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 map-item opacity-0">
          {globalOffices.map((region, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-primary">{region.region}</h3>
              <ul className="space-y-2">
                {region.locations.map((location, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-xl">{getCountryFlag(location)}</span>
                    <span>{location}</span>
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