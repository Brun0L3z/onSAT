import { useEffect } from 'react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { GlassButton } from '@/components/ui/glass-button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

// Template for individual case study pages
export default function CaseStudyTemplate({ caseStudy }: any) {
  // Change navbar background on this page
  useEffect(() => {
    document.body.classList.add('case-studies-page');
    return () => {
      document.body.classList.remove('case-studies-page');
    };
  }, []);

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Case Study Not Found</h1>
          <p className="mb-8">The case study you're looking for could not be found.</p>
          <Link href="/case-studies">
            <Button>Return to Case Studies</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="h-[50vh] relative">
        <img 
          src={caseStudy.featuredImage} 
          alt={caseStudy.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/30"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white container mx-auto max-w-6xl">
          <div className="flex items-center mb-3">
            <Link href="/case-studies">
              <a className="text-white/80 hover:text-white flex items-center">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                All Case Studies
              </a>
            </Link>
          </div>
          <Badge className="mb-3 bg-primary">{caseStudy.industry}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{caseStudy.title}</h1>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-white rounded-full overflow-hidden mr-3">
              <img 
                src={caseStudy.logoImage} 
                alt={caseStudy.client} 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-medium text-xl">{caseStudy.client}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="mb-8 justify-start">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="challenge">Challenge</TabsTrigger>
              <TabsTrigger value="solution">Solution</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="prose prose-lg max-w-none">
                <div className="bg-gray-50 p-8 rounded-xl mb-10">
                  <h2 className="text-3xl font-bold mb-4">Summary</h2>
                  <p className="text-xl text-gray-700 mb-0">{caseStudy.summary}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                    <p className="text-gray-700">{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Our Solution</h3>
                    <p className="text-gray-700">{caseStudy.solution}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-xl mb-10">
                  <h3 className="text-2xl font-bold mb-6">Key Results</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {caseStudy.results.map((result: string, index: number) => (
                      <div key={index} className="flex items-start">
                        <div className="h-8 w-8 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold mr-3 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </div>
                        <p className="text-gray-700 font-medium">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-primary/5 p-8 rounded-xl border-l-4 border-primary">
                  <blockquote className="text-xl text-gray-700 italic mb-6">
                    "{caseStudy.testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div>
                      <p className="font-bold text-lg">{caseStudy.testimonial.author}</p>
                      <p className="text-gray-600">{caseStudy.testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="challenge">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
                <p className="text-xl text-gray-700 mb-8">{caseStudy.challenge}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold mb-2">Key Challenges</h4>
                    <p className="text-gray-600">
                      The organization faced significant operational hurdles that impacted efficiency, safety, and cost management.
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold mb-2">Solution Requirements</h4>
                    <p className="text-gray-600">
                      The client needed a comprehensive solution that addressed their specific industry challenges while maintaining scalability.
                    </p>
                  </div>
                </div>
                
                <div className="bg-primary/5 p-6 rounded-xl mb-8">
                  <h4 className="text-xl font-bold mb-4">Industry Context</h4>
                  <p className="text-gray-700">
                    In the {caseStudy.industry} industry, organizations face unique operational challenges that require specialized fleet management solutions. Traditional approaches often fail to address the specific requirements of {caseStudy.industry.toLowerCase()} operations.
                  </p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="solution">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold mb-6">Our Solution</h2>
                <p className="text-xl text-gray-700 mb-8">{caseStudy.solution}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  {caseStudy.solutionDetails.map((detail: any, index: number) => (
                    <div key={index} className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
                      <h4 className="text-xl font-bold mb-3">{detail.title}</h4>
                      <p className="text-gray-600">{detail.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="bg-gray-50 p-8 rounded-xl mb-10">
                  <h3 className="text-2xl font-bold mb-6">Implementation Process</h3>
                  <ol className="relative border-l border-gray-300 ml-3 space-y-8">
                    <li className="mb-6 ml-6">
                      <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white font-bold">1</span>
                      <h5 className="font-bold text-lg mb-1">Assessment & Planning</h5>
                      <p className="text-gray-600">Thorough analysis of operational needs and infrastructure requirements.</p>
                    </li>
                    <li className="mb-6 ml-6">
                      <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white font-bold">2</span>
                      <h5 className="font-bold text-lg mb-1">Device Installation & Configuration</h5>
                      <p className="text-gray-600">Strategic deployment of hardware and software systems across the fleet.</p>
                    </li>
                    <li className="mb-6 ml-6">
                      <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white font-bold">3</span>
                      <h5 className="font-bold text-lg mb-1">Training & Integration</h5>
                      <p className="text-gray-600">Comprehensive staff training and system integration with existing platforms.</p>
                    </li>
                    <li className="ml-6">
                      <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white font-bold">4</span>
                      <h5 className="font-bold text-lg mb-1">Ongoing Support & Optimization</h5>
                      <p className="text-gray-600">Continuous monitoring, maintenance, and performance optimization.</p>
                    </li>
                  </ol>
                </div>
                
                <div className="bg-primary/5 p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-4">Technology Stack</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                      <div className="text-primary mb-2">
                        <svg className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </div>
                      <p className="font-medium">Satellite Connectivity</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                      <div className="text-primary mb-2">
                        <svg className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="font-medium">Real-time Dashboard</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                      <div className="text-primary mb-2">
                        <svg className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                      </div>
                      <p className="font-medium">AI Analytics</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                      <div className="text-primary mb-2">
                        <svg className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <p className="font-medium">Security Systems</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="results">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold mb-6">Results & Impact</h2>
                
                <div className="bg-gray-50 p-8 rounded-xl mb-10">
                  <h3 className="text-2xl font-bold mb-6">Key Performance Improvements</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {caseStudy.results.map((result: string, index: number) => (
                      <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                          <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="font-medium text-gray-800">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-primary/5 p-8 rounded-xl mb-10">
                  <h3 className="text-2xl font-bold mb-6">Client Testimonial</h3>
                  <blockquote className="text-xl text-gray-700 italic mb-6">
                    "{caseStudy.testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div>
                      <p className="font-bold text-lg">{caseStudy.testimonial.author}</p>
                      <p className="text-gray-600">{caseStudy.testimonial.title}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">Long-term Impact</h3>
                  <p className="text-gray-700 mb-6">
                    Beyond the immediate performance improvements, {caseStudy.client} has experienced sustained benefits from onSAT's solution:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start">
                      <div className="h-8 w-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Significant ROI</p>
                        <p className="text-gray-600">The solution paid for itself within the first year through operational savings.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Business Growth</p>
                        <p className="text-gray-600">Enhanced capabilities enabled expansion into new markets and service areas.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-8 w-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Operational Efficiency</p>
                        <p className="text-gray-600">Long-term improvements in fleet utilization and resource allocation.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-8 w-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Enhanced Safety Culture</p>
                        <p className="text-gray-600">Fundamental improvements in safety procedures and risk management.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-primary text-white py-16 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Fleet Operations?</h2>
          <p className="text-xl max-w-3xl mx-auto mb-10">
            See how onSAT can deliver similar results for your organization with our 
            industry-leading fleet management solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlassButton size="lg">Request a Demo</GlassButton>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}