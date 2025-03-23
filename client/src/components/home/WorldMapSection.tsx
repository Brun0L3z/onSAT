import { useEffect, useRef } from "react";
import { globalOffices } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { MapPin } from "lucide-react";
import * as THREE from "three";

interface GlobeLocation {
  name: string;
  lat: number;
  lng: number;
  color?: string;
}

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

  // Define locations with actual geographical coordinates
  const globeLocations: GlobeLocation[] = [
    { name: 'USA', lat: 37.09, lng: -95.71, color: '#3b82f6' },
    { name: 'Canada', lat: 56.13, lng: -106.35, color: '#3b82f6' },
    { name: 'South Africa', lat: -30.56, lng: 22.94, color: '#3b82f6' },
    { name: 'Cameroon', lat: 7.37, lng: 12.35, color: '#60a5fa' },
    { name: 'Ivory Coast', lat: 7.54, lng: -5.55, color: '#60a5fa' },
    { name: 'Gabon', lat: -0.80, lng: 11.61, color: '#60a5fa' },
    { name: 'Congo', lat: -0.23, lng: 15.83, color: '#60a5fa' },
    { name: 'Dubai, UAE', lat: 25.20, lng: 55.27, color: '#3b82f6' }
  ];

  // Convert lat/lng coordinates to 3D points on a sphere
  const latLngToVector3 = (lat: number, lng: number, radius: number) => {
    // Convert latitude and longitude from degrees to radians
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
  };

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear previous content (important for hot reloading)
    while (mapRef.current.firstChild) {
      mapRef.current.removeChild(mapRef.current.firstChild);
    }

    // Get the container dimensions
    const containerWidth = mapRef.current.clientWidth;
    const containerHeight = mapRef.current.clientHeight;

    // Create a new Three.js scene
    const scene = new THREE.Scene();
    
    // Set up camera
    const camera = new THREE.PerspectiveCamera(50, containerWidth / containerHeight, 0.1, 1000);
    camera.position.z = 300;

    // Set up renderer with transparent background
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerWidth, containerHeight);
    renderer.setClearColor(0x000000, 0); // Transparent background
    
    mapRef.current.appendChild(renderer.domElement);

    // Create Earth globe
    const radius = 100;
    const segments = 64;
    const earthGeometry = new THREE.SphereGeometry(radius, segments, segments);

    // Load Earth texture
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg');
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      transparent: true,
      opacity: 0.9,
    });

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);

    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    // Add glow effect
    const glowGeometry = new THREE.SphereGeometry(radius + 1, 32, 32);
    const glowMaterial = new THREE.ShaderMaterial({
      uniforms: {
        "c": { value: 0.2 },
        "p": { value: 1.9 },
        glowColor: { value: new THREE.Color(0x3b82f6) },
        viewVector: { value: new THREE.Vector3(0, 0, 0) }
      },
      vertexShader: `
        uniform vec3 viewVector;
        uniform float c;
        uniform float p;
        varying float intensity;
        void main() {
          vec3 vNormal = normalize(normal);
          vec3 vNormel = normalize(viewVector);
          intensity = pow(c - dot(vNormal, vNormel), p);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying float intensity;
        void main() {
          vec3 glow = glowColor * intensity;
          gl_FragColor = vec4(glow, 1.0);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true
    });
    
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    glowMesh.scale.set(1.1, 1.1, 1.1);
    scene.add(glowMesh);

    // Create location markers
    const markerGroup = new THREE.Group();
    scene.add(markerGroup);

    globeLocations.forEach((location) => {
      // Create location marker
      const pos = latLngToVector3(location.lat, location.lng, radius);
      
      // Create a small sphere for each location
      const markerGeometry = new THREE.SphereGeometry(1.5, 16, 16);
      const markerMaterial = new THREE.MeshBasicMaterial({ color: location.color || '#3b82f6' });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.position.set(pos.x, pos.y, pos.z);
      
      // Add pulse effect
      const ringGeometry = new THREE.RingGeometry(2, 3, 32);
      const ringMaterial = new THREE.MeshBasicMaterial({ 
        color: location.color || '#3b82f6',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      
      // Position and orient the ring to face outward from the globe
      ring.position.set(pos.x, pos.y, pos.z);
      ring.lookAt(0, 0, 0);
      ring.rotateX(Math.PI / 2);
      
      // Scale to make it slightly offset from the marker
      ring.scale.set(1.2, 1.2, 1.2);
      
      // Create more rings for animation
      const ring2 = ring.clone();
      ring2.scale.set(1.8, 1.8, 1.8);
      ringMaterial.opacity = 0.5;
      
      const ring3 = ring.clone();
      ring3.scale.set(2.5, 2.5, 2.5);
      ringMaterial.opacity = 0.3;
      
      // Add markers and rings to the marker group
      markerGroup.add(marker);
      markerGroup.add(ring);
      markerGroup.add(ring2);
      markerGroup.add(ring3);
    });

    // Animation loop
    let rotationSpeed = 0.001;
    let pulseFactor = 0;

    const animate = () => {
      const animationId = requestAnimationFrame(animate);

      // Rotate the Earth
      earth.rotation.y += rotationSpeed;
      markerGroup.rotation.y += rotationSpeed;
      glowMesh.rotation.y += rotationSpeed;

      // Pulse animation for markers
      pulseFactor += 0.03;
      const scale = 1 + 0.2 * Math.sin(pulseFactor);
      
      // Update uniforms for glow effect
      if (glowMaterial.uniforms) {
        glowMaterial.uniforms.viewVector.value = new THREE.Vector3().subVectors(
          camera.position, 
          glowMesh.position
        );
      }

      renderer.render(scene, camera);

      // Clean up function
      return () => {
        cancelAnimationFrame(animationId);
        scene.remove(earth);
        scene.remove(markerGroup);
        scene.remove(glowMesh);
        renderer.dispose();
      };
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!mapRef.current) return;
      
      const newWidth = mapRef.current.clientWidth;
      const newHeight = mapRef.current.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (mapRef.current) {
        while (mapRef.current.firstChild) {
          mapRef.current.removeChild(mapRef.current.firstChild);
        }
      }
    };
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
            {/* 3D Globe will be rendered here by useEffect */}
            <div className="absolute inset-0 bg-blue-900 animate-pulse flex items-center justify-center">
              <p className="text-blue-100">Loading interactive globe...</p>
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