import { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { caseStudies } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function CaseStudiesSection() {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      style={{
        padding: '5rem 1rem',
        backgroundColor: 'white',
        transition: 'all 1s',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
      }}
    >
      <div className="container mx-auto max-w-6xl">
        <div 
          style={{
            textAlign: 'center',
            marginBottom: '3rem',
            transition: 'all 0.5s',
            transitionDelay: '0.2s',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(10px)'
          }}
        >
          <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See how organizations around the world are transforming their operations with onSAT's satellite-powered fleet management solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {caseStudies.slice(0, 2).map((study, index) => (
            <div
              key={study.id}
              style={{
                transition: 'all 0.7s',
                transitionDelay: `${0.3 + (index * 0.1)}s`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
              }}
            >
              <Link 
                href={study.id === 'mining-fleet-safety' 
                  ? '/case-studies/mining-fleet-safety'
                  : study.id === 'city-transit-optimization'
                  ? '/case-studies/city-transit-optimization'
                  : study.id === 'emergency-response-fleet'
                  ? '/case-studies/emergency-response-fleet'
                  : '/case-studies'
                }
                className="block h-full"
              >
                <Card 
                  className="overflow-hidden h-full cursor-pointer transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <div className="h-64 relative overflow-hidden">
                    <img 
                      src={study.featuredImage} 
                      alt={study.title} 
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${hoverIndex === index ? 'scale-110' : 'scale-100'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="mb-2 bg-primary">{study.industry}</Badge>
                      <h3 className="text-2xl font-bold text-white">{study.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden mr-3">
                        <img 
                          src={study.logoImage} 
                          alt={study.client} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-medium text-gray-800">{study.client}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{study.summary}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-2">
                        {index === 0 && (
                          <>
                            <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                              32% fuel savings
                            </Badge>
                            <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                              Global coverage
                            </Badge>
                          </>
                        )}
                        {index === 1 && (
                          <>
                            <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                              89% safer
                            </Badge>
                            <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                              Remote areas
                            </Badge>
                          </>
                        )}
                      </div>
                      <Button variant="link" className="text-primary p-0">
                        Read case study →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>

        <div style={{
            textAlign: 'center',
            transition: 'all 0.5s',
            transitionDelay: '0.7s',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(10px)'
          }}>
          <Link href="/case-studies">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
              View All Case Studies
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}