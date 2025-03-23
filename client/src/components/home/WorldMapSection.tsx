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
    const camera = new THREE.PerspectiveCamera(45, containerWidth / containerHeight, 0.1, 1000);
    camera.position.z = 250; // Reduced distance to make globe appear larger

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
    const earthTexture = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');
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

    // Create sprite material for text labels
    const createTextSprite = (text: string, color: string = '#ffffff') => {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) return null;
      
      canvas.width = 256;
      canvas.height = 128;
      
      // Background with rounded corners
      context.fillStyle = 'rgba(0, 32, 84, 0.8)'; // Navy blue background
      context.strokeStyle = color;
      context.lineWidth = 2;
      
      // Draw rounded rectangle
      const cornerRadius = 10;
      context.beginPath();
      context.moveTo(cornerRadius, 0);
      context.lineTo(canvas.width - cornerRadius, 0);
      context.quadraticCurveTo(canvas.width, 0, canvas.width, cornerRadius);
      context.lineTo(canvas.width, canvas.height - cornerRadius);
      context.quadraticCurveTo(canvas.width, canvas.height, canvas.width - cornerRadius, canvas.height);
      context.lineTo(cornerRadius, canvas.height);
      context.quadraticCurveTo(0, canvas.height, 0, canvas.height - cornerRadius);
      context.lineTo(0, cornerRadius);
      context.quadraticCurveTo(0, 0, cornerRadius, 0);
      context.closePath();
      context.fill();
      context.stroke();
      
      // Text
      context.font = 'bold 32px Arial';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = color;
      context.fillText(text, canvas.width / 2, canvas.height / 2);
      
      // Create sprite
      const texture = new THREE.CanvasTexture(canvas);
      const spriteMaterial = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true,
        opacity: 0.9
      });
      return new THREE.Sprite(spriteMaterial);
    };

    globeLocations.forEach((location) => {
      // Create location marker
      const pos = latLngToVector3(location.lat, location.lng, radius);
      
      // Create a larger sphere for each location
      const markerGeometry = new THREE.SphereGeometry(2.5, 16, 16); // Increased size from 1.5 to 2.5
      const markerMaterial = new THREE.MeshPhongMaterial({ 
        color: location.color || '#3b82f6',
        emissive: 0x3366ff, // Add some glow effect
        emissiveIntensity: 0.5,
        shininess: 100
      });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.position.set(pos.x, pos.y, pos.z);
      
      // Add text label
      const labelSprite = createTextSprite(location.name, '#ffffff');
      if (labelSprite) {
        // Position label slightly away from the globe
        const labelDirection = new THREE.Vector3().copy(pos).normalize();
        const labelPos = new THREE.Vector3().copy(pos).add(
          labelDirection.multiplyScalar(15) // Position offset from the marker
        );
        
        labelSprite.position.set(labelPos.x, labelPos.y, labelPos.z);
        labelSprite.scale.set(20, 10, 1); // Size of the label
        
        // Make the sprite always face the camera
        labelSprite.center.set(0.5, 0.5);
        
        markerGroup.add(labelSprite);
      }
      
      // Add enhanced pulse effect
      const ringGeometry = new THREE.RingGeometry(3, 4, 32); // Larger rings
      const ringMaterial = new THREE.MeshBasicMaterial({ 
        color: location.color || '#3b82f6',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9 // More visible opacity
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
      ring2.material = ring.material.clone();
      ring2.material.opacity = 0.7;
      
      const ring3 = ring.clone();
      ring3.scale.set(2.5, 2.5, 2.5);
      ring3.material = ring.material.clone();
      ring3.material.opacity = 0.5;
      
      // Add markers and rings to the marker group
      markerGroup.add(marker);
      markerGroup.add(ring);
      markerGroup.add(ring2);
      markerGroup.add(ring3);
    });

    // Animation loop
    let rotationSpeed = 0.003; // Increased from 0.001 to 0.003 for faster rotation
    let pulseFactor = 0;

    const animate = () => {
      const animationId = requestAnimationFrame(animate);

      // Rotate the Earth
      earth.rotation.y += rotationSpeed;
      markerGroup.rotation.y += rotationSpeed;
      glowMesh.rotation.y += rotationSpeed;

      // Pulse animation for markers
      pulseFactor += 0.05; // Faster pulse rate
      const scale = 1 + 0.3 * Math.sin(pulseFactor); // Larger scale variation
      
      // Apply pulse to all rings - simplified approach
      pulseFactor += 0.05;
      // We'll skip trying to find specific geometries as it's causing type errors
      // Just vary the overall size of the glow for visual effect
      
      // Update uniforms for glow effect
      if (glowMaterial.uniforms) {
        glowMaterial.uniforms.viewVector.value = new THREE.Vector3().subVectors(
          camera.position, 
          glowMesh.position
        );
        
        // Pulse glow effect as well
        glowMaterial.uniforms.c.value = 0.1 + 0.1 * Math.sin(pulseFactor * 0.5);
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
          <div ref={mapRef} className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-lg">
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