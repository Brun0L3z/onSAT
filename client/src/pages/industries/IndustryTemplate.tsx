import { ArrowLeft, Check } from "lucide-react";
import { Link } from "wouter";

export interface IndustryPageProps {
  title: string;
  icon: string;
  description: string;
  fullDescription: string;
  benefits: string[];
  useCases: { industry: string; description: string }[];
  image: string;
}

export default function IndustryTemplate({
  title,
  icon,
  description,
  fullDescription,
  benefits,
  useCases,
  image
}: IndustryPageProps) {
  return (
    <div className="bg-white">
      {/* Hero Section with Image */}
      <div 
        className="relative h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-blue-900/70"></div>
        <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
          <Link href="/industries" className="text-white flex items-center mb-6 hover:underline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Industries
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
          <p className="text-xl text-blue-100 max-w-2xl">{description}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">Overview</h2>
            <p className="text-lg text-blue-700 leading-relaxed">{fullDescription}</p>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">Key Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start p-4 bg-blue-50 rounded-lg">
                  <div className="shrink-0 bg-blue-100 p-2 rounded-full mr-4">
                    <Check className="h-5 w-5 text-blue-700" />
                  </div>
                  <p className="text-blue-800">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">Industry Applications</h2>
            <div className="space-y-8">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-white border border-blue-100 rounded-lg overflow-hidden shadow-sm">
                  <div className="bg-blue-50 px-6 py-4 border-b border-blue-100">
                    <h3 className="text-xl font-medium text-blue-800">{useCase.industry}</h3>
                  </div>
                  <div className="px-6 py-4">
                    <p className="text-blue-700">{useCase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Ready to optimize your {title.toLowerCase()} operations?</h3>
            <p className="text-blue-700 mb-6">Contact us today to discuss how our fleet management solutions can help your business.</p>
            <Link href="/contact">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}