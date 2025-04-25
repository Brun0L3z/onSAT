import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function ConstructionPage() {
  // Get the construction industry data
  const constructionData = industryItems.find(item => item.title === "Construction");

  if (!constructionData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={constructionData.title}
      icon={constructionData.icon}
      description={constructionData.description}
      fullDescription={constructionData.fullDescription}
      benefits={constructionData.benefits}
      useCases={constructionData.useCases}
      image={constructionData.image}
    />
  );
}