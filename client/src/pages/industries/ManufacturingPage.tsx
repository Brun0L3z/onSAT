import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function ManufacturingPage() {
  // Get the manufacturing industry data
  const manufacturingData = industryItems.find(item => item.title === "Manufacturing");

  if (!manufacturingData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={manufacturingData.title}
      icon={manufacturingData.icon}
      description={manufacturingData.description}
      fullDescription={manufacturingData.fullDescription}
      benefits={manufacturingData.benefits}
      useCases={manufacturingData.useCases}
      image={manufacturingData.image}
    />
  );
}