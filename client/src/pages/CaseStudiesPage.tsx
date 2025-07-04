import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { caseStudies } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { GlassButton } from '@/components/ui/glass-button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DemoRequestForm } from '@/components/ui/demo-request-form';

export default function CaseStudiesPage() {
  const [location, setLocation] = useLocation();
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(caseStudies[0]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isDemoFormOpen, setIsDemoFormOpen] = useState(false);

  // Check if a specific case study is requested in the URL
  useEffect(() => {
    const caseStudyId = location.split('#')[1];
    if (caseStudyId) {
      const study = caseStudies.find(cs => cs.id === caseStudyId);
      if (study) {
        setSelectedCaseStudy(study);
      }
    }
  }, [location]);

  // Change navbar background on this page
  useEffect(() => {
    document.body.classList.add('case-studies-page');
    return () => {
      document.body.classList.remove('case-studies-page');
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary text-white py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold mb-8">Customer Success Stories</h1>
          <p className="text-xl max-w-3xl mb-10">
            Discover how organizations around the world have transformed their fleet operations using onSAT's satellite-powered telematics solutions.
          </p>
          <GlassButton size="lg">Request a Custom Case Study</GlassButton>
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {caseStudies.map((study) => (
              <Card 
                key={study.id} 
                className={`overflow-hidden cursor-pointer transition-all hover:shadow-lg ${selectedCaseStudy.id === study.id ? 'ring-2 ring-primary' : ''}`}
                onClick={() => {
                  setSelectedCaseStudy(study);
                  if (study.id === 'mining-fleet-safety') {
                    setLocation('/case-studies/mining-fleet-safety', { replace: true });
                  } else if (study.id === 'city-transit-optimization') {
                    setLocation('/case-studies/city-transit-optimization', { replace: true });
                  } else if (study.id === 'emergency-response-fleet') {
                    setLocation('/case-studies/emergency-response-fleet', { replace: true });
                  } else {
                    setLocation(`/case-studies#${study.id}`, { replace: true });
                  }
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  });
                }}
              >
                <div className="h-64 relative overflow-hidden">
                  <img 
                    src={study.featuredImage} 
                    alt={study.title} 
                    className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="mb-2 bg-primary">{study.industry}</Badge>
                    <h3 className="text-2xl font-bold text-white">{study.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">{study.summary}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-800">{study.client}</span>
                    </div>
                    <Link href={
                      study.id === 'mining-fleet-safety' 
                        ? '/case-studies/mining-fleet-safety'
                        : study.id === 'city-transit-optimization'
                        ? '/case-studies/city-transit-optimization'
                        : study.id === 'emergency-response-fleet'
                        ? '/case-studies/emergency-response-fleet'
                        : '/case-studies'
                    }>
                      <Button variant="link" className="text-primary p-0">Read case study →</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Case Study Detail */}
      <div className="bg-gray-50 py-20 px-4" id="case-study-detail">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Header */}
            <div className="relative">
              <div className="h-64 md:h-96 bg-gray-300 relative">
                <img 
                  src={selectedCaseStudy.featuredImage} 
                  alt={selectedCaseStudy.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                <Badge className="mb-3 bg-primary">{selectedCaseStudy.industry}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-3">{selectedCaseStudy.title}</h2>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white rounded-full overflow-hidden mr-3">
                    <img 
                      src={selectedCaseStudy.logoImage} 
                      alt={selectedCaseStudy.client} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-medium">{selectedCaseStudy.client}</span>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-6 md:p-10">
              <Tabs 
                defaultValue="overview" 
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="mb-8">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="challenge">Challenge</TabsTrigger>
                  <TabsTrigger value="solution">Solution</TabsTrigger>
                  <TabsTrigger value="results">Results</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview">
                  <div className="prose max-w-none">
                    <h3 className="text-2xl font-bold mb-4">Overview</h3>
                    <p className="text-gray-600 text-lg mb-8">{selectedCaseStudy.summary}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="text-xl font-bold mb-3">Challenge</h4>
                        <p className="text-gray-600">{selectedCaseStudy.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-3">Solution</h4>
                        <p className="text-gray-600">{selectedCaseStudy.solution}</p>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-6 rounded-xl mb-8">
                      <h4 className="text-xl font-bold mb-4">Key Results</h4>
                      <ul className="space-y-2">
                        {selectedCaseStudy.results.map((result, index) => (
                          <li key={index} className="flex items-start">
                            <svg className="h-6 w-6 text-primary mt-0.5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-gray-700">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-primary/5 p-6 rounded-xl border-l-4 border-primary">
                      <blockquote className="text-gray-700 italic mb-4">
                        "{selectedCaseStudy.testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center">
                        <div>
                          <p className="font-bold">{selectedCaseStudy.testimonial.author}</p>
                          <p className="text-sm text-gray-600">{selectedCaseStudy.testimonial.title}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="challenge">
                  <div className="prose max-w-none">
                    <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                    <p className="text-gray-600 text-lg mb-8">{selectedCaseStudy.challenge}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                          <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h4 className="text-xl font-bold mb-2">Pain Points</h4>
                        <p className="text-gray-600">The organization faced critical challenges that were impacting their operational efficiency and bottom line.</p>
                      </div>
                      
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                          <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                          </svg>
                        </div>
                        <h4 className="text-xl font-bold mb-2">Requirements</h4>
                        <p className="text-gray-600">The solution needed to address specific operational needs while maintaining cost-effectiveness and scalability.</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="solution">
                  <div className="prose max-w-none">
                    <h3 className="text-2xl font-bold mb-4">Our Solution</h3>
                    <p className="text-gray-600 text-lg mb-8">{selectedCaseStudy.solution}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      {selectedCaseStudy.solutionDetails.map((detail, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                          <h4 className="text-xl font-bold mb-3">{detail.title}</h4>
                          <p className="text-gray-600">{detail.description}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-primary/5 p-8 rounded-xl">
                      <h4 className="text-xl font-bold mb-4">Implementation Process</h4>
                      <ol className="relative border-l border-gray-300 ml-3 space-y-6">
                        <li className="mb-6 ml-6">
                          <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white">1</span>
                          <h5 className="font-bold text-lg mb-1">Assessment & Planning</h5>
                          <p className="text-gray-600">Comprehensive analysis of operational needs and infrastructure requirements.</p>
                        </li>
                        <li className="mb-6 ml-6">
                          <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white">2</span>
                          <h5 className="font-bold text-lg mb-1">Device Installation & Configuration</h5>
                          <p className="text-gray-600">Strategic deployment of hardware and software systems across the fleet.</p>
                        </li>
                        <li className="mb-6 ml-6">
                          <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white">3</span>
                          <h5 className="font-bold text-lg mb-1">Training & Integration</h5>
                          <p className="text-gray-600">Comprehensive staff training and system integration with existing platforms.</p>
                        </li>
                        <li className="ml-6">
                          <span className="flex absolute -left-4 justify-center items-center w-8 h-8 rounded-full bg-primary text-white">4</span>
                          <h5 className="font-bold text-lg mb-1">Ongoing Support & Optimization</h5>
                          <p className="text-gray-600">Continuous monitoring, maintenance, and performance optimization.</p>
                        </li>
                      </ol>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="results">
                  <div className="prose max-w-none">
                    <h3 className="text-2xl font-bold mb-4">Results & Impact</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      <div>
                        <img 
                          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                          alt="Results Chart" 
                          className="rounded-xl mb-4 w-full h-64 object-cover"
                        />
                        <h4 className="text-xl font-bold mb-2">Key Metrics</h4>
                        <p className="text-gray-600">The implementation delivered measurable improvements across all core performance indicators.</p>
                      </div>
                      
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <h4 className="text-xl font-bold mb-4">Performance Improvements</h4>
                        <ul className="space-y-4">
                          {selectedCaseStudy.results.map((result, index) => (
                            <li key={index} className="flex items-start">
                              <svg className="h-6 w-6 text-green-500 mt-0.5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                              </svg>
                              <span className="text-gray-700">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="bg-primary/5 p-8 rounded-xl mb-10">
                      <div className="flex items-start mb-8">
                        <div className="flex-shrink-0 mr-4">
                          <svg className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-4">Client Testimonial</h4>
                          <blockquote className="text-gray-700 italic text-lg mb-4">
                            "{selectedCaseStudy.testimonial.quote}"
                          </blockquote>
                          <div className="flex items-center">
                            <div>
                              <p className="font-bold">{selectedCaseStudy.testimonial.author}</p>
                              <p className="text-sm text-gray-600">{selectedCaseStudy.testimonial.title}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                      <h4 className="text-xl font-bold mb-4">Long-Term Benefits</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <h5 className="font-bold mb-2">Cost Efficiency</h5>
                          <p className="text-gray-600">Sustained reduction in operational expenses and improved budget allocation.</p>
                        </div>
                        
                        <div className="text-center">
                          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                          </div>
                          <h5 className="font-bold mb-2">Scalability</h5>
                          <p className="text-gray-600">Flexible system architecture that grows with the organization's needs.</p>
                        </div>
                        
                        <div className="text-center">
                          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <h5 className="font-bold mb-2">Risk Mitigation</h5>
                          <p className="text-gray-600">Enhanced security protocols and improved compliance with industry regulations.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            {/* Footer */}
            <div className="bg-gray-50 p-6 md:p-10 flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-600">Want to achieve similar results for your organization?</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="default" onClick={() => setIsDemoFormOpen(true)}>Request a Demo</Button>
                <Link href="/contact">
                  <Button variant="outline">Contact Sales</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Fleet Management?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join the hundreds of organizations that have revolutionized their operations with onSAT's industry-leading telematics solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlassButton size="lg" onClick={() => setIsDemoFormOpen(true)}>Request a Demo</GlassButton>
            <Link href="/contact">
              <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Demo Request Form */}
      <DemoRequestForm 
        open={isDemoFormOpen} 
        onOpenChange={setIsDemoFormOpen} 
      />
    </div>
  );
}