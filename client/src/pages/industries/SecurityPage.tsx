import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function SecurityPage() {
  // Get the security industry data
  const securityData = industryItems.find(item => item.title === "Security");

  if (!securityData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={securityData.title}
      icon={securityData.icon}
      description={securityData.description}
      fullDescription={securityData.fullDescription}
      benefits={securityData.benefits}
      useCases={securityData.useCases}
      image={securityData.image}
    />
  );
}