import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function HealthcarePage() {
  // Get the healthcare industry data
  const healthcareData = industryItems.find(item => item.title === "Healthcare");

  if (!healthcareData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={healthcareData.title}
      icon={healthcareData.icon}
      description={healthcareData.description}
      fullDescription={healthcareData.fullDescription}
      benefits={healthcareData.benefits}
      useCases={healthcareData.useCases}
      image={healthcareData.image}
    />
  );
}