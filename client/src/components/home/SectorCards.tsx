import { useState } from "react";
import { Building, Users, Landmark, Globe } from "lucide-react";

interface SectorCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  details: string;
  imageSrc: string;
}

const SectorCard = ({ title, icon, imageSrc }: SectorCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative h-72 w-full cursor-pointer group rounded-lg overflow-hidden transition duration-300 shadow-lg hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card with background image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transform transition-transform duration-300"
        style={{ 
          backgroundImage: `url(${imageSrc})`,
          transform: isHovered ? 'scale(1.05)' : 'scale(1)'
        }}
      >
        {/* Overlay for better text visibility */}
        <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isHovered ? 'opacity-40' : 'opacity-50'}`}></div>
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-white">
        <div className="rounded-full bg-white/20 p-3 mb-4 backdrop-blur-sm">
          {icon}
        </div>
        <h3 className="text-xl font-medium mb-2 text-center">{title}</h3>
      </div>
    </div>
  );
};

const SectorCards = () => {
  const sectors = [
    {
      title: "Individuals",
      icon: <Users className="h-6 w-6" />,
      description: "Personalized tracking and security solutions for everyday needs",
      details: "We offer personal vehicle tracking, real-time location monitoring, and emergency assistance services tailored for individual customers seeking peace of mind.",
      imageSrc: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      title: "Businesses",
      icon: <Building className="h-6 w-6" />,
      description: "Comprehensive fleet management solutions for enterprises",
      details: "Our advanced analytics, fuel monitoring, and driver behavior tracking help businesses optimize operations and reduce fleet management costs.",
      imageSrc: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      title: "Governments",
      icon: <Landmark className="h-6 w-6" />,
      description: "Secure infrastructure for official and emergency vehicles",
      details: "We provide high-security tracking systems for government agencies with advanced encryption and priority satellite communications.",
      imageSrc: "https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      title: "International Orgs",
      icon: <Globe className="h-6 w-6" />,
      description: "Global solutions for cross-border operations and logistics",
      details: "Our global satellite coverage ensures uninterrupted tracking for international humanitarian missions and cross-border operations.",
      imageSrc: "https://images.unsplash.com/photo-1512076249812-fd58fb2c7c28?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    }
  ];

  return (
    <div className="container mx-auto px-4 relative z-10" style={{ marginTop: "-70px" }}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {sectors.map((sector, index) => (
          <SectorCard 
            key={index}
            title={sector.title}
            icon={sector.icon}
            description={sector.description}
            details={sector.details}
            imageSrc={sector.imageSrc}
          />
        ))}
      </div>
    </div>
  );
};

export default SectorCards;