import { useState } from "react";
import { Building, Users, Landmark, Globe, Play } from "lucide-react";
import { GlassButton } from "@/components/ui/glass-button";

interface SectorCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  details: string;
  imageSrc: string;
  videoId: string;
}

const SectorCard = ({ title, icon, description, details, imageSrc, videoId }: SectorCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleVideoClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card from flipping back when clicking the button
    
    // Create modal with YouTube embed
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="relative bg-white rounded-lg overflow-hidden w-full max-w-3xl">
        <button class="absolute top-2 right-2 bg-white rounded-full p-1 z-10 text-black">&times;</button>
        <iframe 
          width="100%" 
          height="480" 
          src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
          title="YouTube video player" 
          frameborder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen>
        </iframe>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add click event to close button
    const closeBtn = modal.querySelector('button');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
      });
    }
    
    // Also close when clicking outside the iframe
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  };

  return (
    <div 
      className="relative w-[290px] h-[400px] mx-auto cursor-pointer perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className={`absolute inset-0 w-full h-full transform-style-3d transition-all duration-500 ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front of the card */}
        <div className="absolute inset-0 backface-hidden rounded-lg overflow-hidden shadow-lg">
          {/* Card with background image */}
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-navy-900"
            style={{ backgroundImage: `url(${imageSrc})` }}
          >
            {/* Dark gradient overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/60 to-navy-900/30"></div>
          </div>
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-between p-6 text-white">
            <div className="w-full">
              {title === "International Orgs" ? (
                <div className="w-full flex justify-center mb-4">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/United_Nations_light_blue_logo.svg/1200px-United_Nations_light_blue_logo.svg.png" 
                    alt="UN Logo" 
                    className="h-16 object-contain"
                  />
                </div>
              ) : (
                <div className="text-blue-400 mb-4 flex justify-center">
                  {icon}
                </div>
              )}
            </div>
            
            <h3 className="text-xl font-medium mt-auto text-center text-blue-400">{title}</h3>
          </div>
        </div>
        
        {/* Back of the card */}
        <div className="absolute inset-0 backface-hidden rounded-lg overflow-hidden bg-navy-900 text-white p-6 rotate-y-180 shadow-lg flex flex-col items-center justify-center">
          <h3 className="text-xl font-medium mb-6 text-center text-blue-400">{title}</h3>
          <p className="text-white text-sm mb-6 text-center">{description}</p>
          <div className="flex justify-center">
            <GlassButton 
              onClick={handleVideoClick}
              variant="navy"
              size="sm"
              className="flex items-center gap-2"
            >
              <Play className="h-4 w-4" /> Watch Video
            </GlassButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectorCards = () => {
  const sectors = [
    {
      title: "Individuals",
      icon: <Users className="h-8 w-8" />,
      description: "Track your personal vehicles with military-grade security and real-time monitoring.",
      details: "We offer personal vehicle tracking, real-time location monitoring, and emergency assistance services tailored for individual customers seeking peace of mind.",
      imageSrc: "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      videoId: "dQw4w9WgXcQ" // Example YouTube video ID
    },
    {
      title: "Businesses",
      icon: <Building className="h-8 w-8" />,
      description: "Optimize your vehicle fleet with comprehensive tracking, analytics and management tools.",
      details: "Our advanced analytics, fuel monitoring, and driver behavior tracking help businesses optimize operations and reduce fleet management costs.",
      imageSrc: "https://images.pexels.com/photos/2519374/pexels-photo-2519374.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      videoId: "XIMLoLxmTDw" // Example YouTube video ID
    },
    {
      title: "Governments",
      icon: <Landmark className="h-8 w-8" />,
      description: "Secure monitoring for official vehicles with encrypted communications and priority support.",
      details: "We provide high-security tracking systems for government agencies with advanced encryption and priority satellite communications.",
      imageSrc: "https://images.pexels.com/photos/208702/pexels-photo-208702.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      videoId: "9bZkp7q19f0" // Example YouTube video ID
    },
    {
      title: "International Orgs",
      icon: <Globe className="h-8 w-8" />,
      description: "Global coverage for cross-border operations with reliable tracking anywhere on Earth.",
      details: "Our global satellite coverage ensures uninterrupted tracking for international humanitarian missions and cross-border operations.",
      imageSrc: "https://images.pexels.com/photos/33964/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      videoId: "jNQXAC9IVRw" // Example YouTube video ID
    }
  ];

  return (
    <div className="container mx-auto px-4 relative z-10" style={{ marginTop: "-70px" }}>
      <div className="flex justify-center lg:justify-between flex-wrap gap-6">
        {sectors.map((sector, index) => (
          <SectorCard 
            key={index}
            title={sector.title}
            icon={sector.icon}
            description={sector.description}
            details={sector.details}
            imageSrc={sector.imageSrc}
            videoId={sector.videoId}
          />
        ))}
      </div>
    </div>
  );
};

export default SectorCards;