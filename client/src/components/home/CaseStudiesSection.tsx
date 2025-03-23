import { useState } from "react";
import { caseStudies } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Award, ChevronRight, Quote } from "lucide-react";
import { GlassButton } from "@/components/ui/glass-button";

const CaseStudiesSection = () => {
  const [activeCase, setActiveCase] = useState(caseStudies[0].id);
  
  // Initialize animation
  useInViewAnimation(".case-item", { threshold: 0.1 });

  const activeStudy = caseStudies.find(study => study.id === activeCase);

  return (
    <section id="case-studies" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4 opacity-0 case-item">
            Success Stories
          </h2>
          <p className="text-lg text-blue-700 opacity-0 case-item">
            Discover how onSAT has helped organizations across various industries optimize their fleet operations and achieve significant results.
          </p>
        </div>

        <Tabs defaultValue={caseStudies[0].id} value={activeCase} onValueChange={setActiveCase} className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1">
              <TabsList className="flex flex-col w-full bg-white rounded-lg shadow-md mb-6 h-auto">
                {caseStudies.map((study) => (
                  <TabsTrigger
                    key={study.id}
                    value={study.id}
                    className="flex items-start px-4 py-6 text-left border-b border-blue-100 last:border-b-0 data-[state=active]:bg-blue-50 data-[state=active]:shadow-sm transition-all"
                  >
                    <div className="flex items-start">
                      <div className="hidden sm:block w-14 h-14 rounded-md overflow-hidden shrink-0 mr-4">
                        <img
                          src={study.image}
                          alt={study.client}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-blue-900 mb-1 text-base sm:text-lg">{study.title}</h3>
                        <p className="text-blue-600 text-sm">{study.brief}</p>
                        <div className="flex items-center mt-2 text-xs text-blue-500">
                          <span className="flex items-center">
                            <FileText className="h-3 w-3 mr-1" /> {study.industry}
                          </span>
                          <span className="mx-2">•</span>
                          <span>{study.location}</span>
                        </div>
                      </div>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="lg:col-span-2">
              {caseStudies.map(study => (
                <TabsContent key={study.id} value={study.id} className="mt-0 data-[state=active]:animate-in">
                  <Card className="bg-white shadow-lg border-0 overflow-hidden">
                    <div className="h-64 overflow-hidden">
                      <img 
                        src={study.image} 
                        alt={study.client} 
                        className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-8">
                      <div className="flex items-center mb-6">
                        <Award className="w-6 h-6 text-blue-600 mr-2" />
                        <h3 className="text-xl font-bold text-blue-900">{study.client}</h3>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-blue-800 mb-2">The Challenge</h4>
                        <p className="text-blue-700">{study.challenge}</p>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-blue-800 mb-2">Our Solution</h4>
                        <p className="text-blue-700">{study.solution}</p>
                      </div>

                      <div className="mb-8">
                        <h4 className="font-semibold text-blue-800 mb-2">Key Results</h4>
                        <ul className="space-y-2">
                          {study.results.map((result, index) => (
                            <li key={index} className="flex items-start">
                              <ChevronRight className="w-5 h-5 text-blue-500 mr-2 shrink-0 mt-0.5" />
                              <span className="text-blue-700">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <blockquote className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500 mb-6">
                        <Quote className="w-8 h-8 text-blue-300 mb-4" />
                        <p className="text-blue-800 italic mb-4">{study.testimonial.quote}</p>
                        <footer className="text-blue-700">
                          <strong>{study.testimonial.author}</strong>
                          <br />
                          <span className="text-sm">{study.testimonial.position}</span>
                        </footer>
                      </blockquote>

                      <div className="text-center">
                        <GlassButton>
                          View Full Case Study <ChevronRight className="w-4 h-4 ml-1" />
                        </GlassButton>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default CaseStudiesSection;