import { useState } from "react";
import { Building, Users, Landmark, Globe } from "lucide-react";

interface SectorCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  details: string;
}

const SectorCard = ({ title, icon, description, details }: SectorCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-72 w-full perspective-1000 cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className={`relative w-full h-full transform-style-3d transition-all duration-500 ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front of the card */}
        <div className="absolute inset-0 backface-hidden rounded-xl shadow-lg bg-white border border-gray-100 p-6 flex flex-col items-center justify-center">
          <div className="text-primary mb-4 rounded-full bg-blue-50 p-3">
            {icon}
          </div>
          <h3 className="text-xl font-bold mb-2 text-center">{title}</h3>
          <p className="text-gray-600 text-center text-sm">{description}</p>
        </div>
        
        {/* Back of the card */}
        <div className="absolute inset-0 backface-hidden rounded-xl shadow-lg bg-gradient-to-br from-primary to-primary/80 text-white p-6 rotate-y-180 flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold mb-4 text-center">{title}</h3>
          <p className="text-white/90 text-center text-sm">{details}</p>
        </div>
      </div>
    </div>
  );
};

const SectorCards = () => {
  const sectors = [
    {
      title: "Individuals",
      icon: <Users className="h-10 w-10" />,
      description: "Personalized tracking and security solutions for everyday needs",
      details: "We offer personal vehicle tracking, real-time location monitoring, and emergency assistance services tailored for individual customers seeking peace of mind."
    },
    {
      title: "Businesses",
      icon: <Building className="h-10 w-10" />,
      description: "Comprehensive fleet management solutions for enterprises",
      details: "Our advanced analytics, fuel monitoring, and driver behavior tracking help businesses optimize operations and reduce fleet management costs."
    },
    {
      title: "Governments",
      icon: <Landmark className="h-10 w-10" />,
      description: "Secure infrastructure for official and emergency vehicles",
      details: "We provide high-security tracking systems for government agencies with advanced encryption and priority satellite communications."
    },
    {
      title: "International Organizations",
      icon: <Globe className="h-10 w-10" />,
      description: "Global solutions for cross-border operations and logistics",
      details: "Our global satellite coverage ensures uninterrupted tracking for international humanitarian missions and cross-border operations."
    }
  ];

  return (
    <div className="container mx-auto px-4 relative z-10" style={{ marginTop: "-120px" }}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sectors.map((sector, index) => (
          <SectorCard 
            key={index}
            title={sector.title}
            icon={sector.icon}
            description={sector.description}
            details={sector.details}
          />
        ))}
      </div>
    </div>
  );
};

export default SectorCards;