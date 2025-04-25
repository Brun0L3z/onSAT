import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";
import { Truck } from "lucide-react";

export default function LogisticsPage() {
  // Get the logistics industry data
  const logisticsData = industryItems.find(item => item.title === "Logistics");

  if (!logisticsData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={logisticsData.title}
      icon={logisticsData.icon}
      description={logisticsData.description}
      fullDescription={logisticsData.fullDescription}
      benefits={logisticsData.benefits}
      useCases={logisticsData.useCases}
      image={logisticsData.image}
    />
  );
}