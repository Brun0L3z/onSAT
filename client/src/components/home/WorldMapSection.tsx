import { useEffect, useRef } from "react";
import { globalOffices } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { MapPin } from "lucide-react";

const WorldMapSection = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  useInViewAnimation('.map-item');

  useEffect(() => {
    if (!mapRef.current) return;
    
    // Initialize an SVG map inside the container
    const width = mapRef.current.clientWidth;
    const height = 500;
    
    // SVG markup for a simple world map
    const svgMarkup = `
      <svg width="${width}" height="${height}" viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg">
        <!-- Simple world map outline - path data is simplified -->
        <path d="M141,147 l-10,-25 l34,-43 l11,-52 l48,-4 l35,-22 l26,7 l13,43 l-26,33 l6,28 l-39,28 l-21,34 l-42,8 l-35,-37 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M235,35 l61,8 l69,-2 l29,15 l19,32 l-13,28 l26,19 l26,39 l-8,39 l-26,-6 l-28,45 l-15,-33 l-32,-2 l-20,-25 l-23,38 l-37,16 l-1,-23 l-36,-22 l9,-25 l-12,-81 l12,-70 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M516,57 l27,15 l52,-13 l11,25 l-38,22 l-11,42 l49,17 l46,-26 l42,3 l-4,33 l-33,30 l-26,-7 l-27,40 l-36,13 l-38,-18 l-46,-39 l-26,-59 l15,-44 l24,-23 l19,-11 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M406,169 l70,6 l39,24 l-5,47 l24,48 l-24,43 l-43,12 l-41,-22 l-21,-30 l-30,-2 l-30,-52 l7,-35 l27,-32 l27,-7 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M592,223 l36,15 l66,-31 l38,43 l-17,48 l-44,27 l-55,-8 l-21,-46 l-3,-48 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M732,124 l59,2 l59,32 l6,33 l-14,41 l-38,5 l-22,-25 l-33,15 l-17,-32 l0,-71 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M618,335 l65,16 l11,27 l-26,36 l-35,5 l-40,-17 l-5,-23 l30,-44 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M151,248 l-37,21 l-26,33 l56,46 l79,-17 l26,-22 l-5,-31 l19,-39 l38,-30 l1,26 l-21,44 l9,59 l-20,16 l-49,3 l-61,-5 l-65,-15 l-2,-45 l30,-32 l28,-12 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M379,387 l44,4 l13,17 l-25,27 l-2,41 l49,19 l15,-13 l12,-55 l42,-41 l60,-17 l50,23 l-6,48 l-19,56 l-44,13 l-50,-6 l-87,-46 l-65,-2 l-80,-37 l-39,-36 l15,-24 l71,-10 l46,39 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
        <path d="M876,374 l-26,-33 l-23,-55 l12,-32 l37,-8 l22,28 l13,44 l1,34 l-36,22 Z" fill="#e0e0e0" stroke="#bdbdbd"/>
      </svg>
    `;
    
    mapRef.current.innerHTML = svgMarkup;
    
    // Add location markers
    globalOffices.forEach(region => {
      region.coordinates.forEach((coord, index) => {
        const locationName = region.locations[index];
        
        // Convert geo coordinates to SVG space - this is a simplified conversion
        // Real mapping would use proper geo projection
        const x = (coord.lng + 180) * (width / 360);
        const y = (90 - coord.lat) * (height / 180);
        
        const markerElement = document.createElement('div');
        markerElement.className = 'absolute flex flex-col items-center';
        markerElement.style.left = `${x}px`;
        markerElement.style.top = `${y}px`;
        markerElement.style.transform = 'translate(-50%, -100%)';
        markerElement.innerHTML = `
          <div class="text-blue-500 animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          <div class="mt-1 bg-navy-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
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
                  <li key={idx} className="flex items-start">
                    <MapPin className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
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