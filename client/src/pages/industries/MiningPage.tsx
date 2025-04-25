import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function MiningPage() {
  // Get the mining industry data
  const miningData = industryItems.find(item => item.title === "Mining");

  if (!miningData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={miningData.title}
      icon={miningData.icon}
      description={miningData.description}
      fullDescription={miningData.fullDescription}
      benefits={miningData.benefits}
      useCases={miningData.useCases}
      image={miningData.image}
    />
  );
}