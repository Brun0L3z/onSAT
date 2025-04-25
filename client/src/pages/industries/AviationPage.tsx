import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function AviationPage() {
  // Get the aviation industry data
  const aviationData = industryItems.find(item => item.title === "Aviation");

  if (!aviationData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={aviationData.title}
      icon={aviationData.icon}
      description={aviationData.description}
      fullDescription={aviationData.fullDescription}
      benefits={aviationData.benefits}
      useCases={aviationData.useCases}
      image={aviationData.image}
    />
  );
}