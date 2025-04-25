import { industryItems } from "@/lib/constants";
import IndustryTemplate from "./IndustryTemplate";

export default function EducationPage() {
  // Get the education industry data
  const educationData = industryItems.find(item => item.title === "Education");

  if (!educationData) {
    return <div>Industry data not found</div>;
  }

  return (
    <IndustryTemplate
      title={educationData.title}
      icon={educationData.icon}
      description={educationData.description}
      fullDescription={educationData.fullDescription}
      benefits={educationData.benefits}
      useCases={educationData.useCases}
      image={educationData.image}
    />
  );
}