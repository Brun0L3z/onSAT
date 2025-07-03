import { useEffect } from "react";
import { Link } from "wouter";
import { stats, globalOffices } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { GlassButton } from "@/components/ui/glass-button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function AboutPage() {
  // Change navbar background on this page
  useEffect(() => {
    document.body.classList.add('about-page');
    return () => {
      document.body.classList.remove('about-page');
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary text-white py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold mb-8">About onSAT</h1>
          <p className="text-xl max-w-3xl mb-10">
            We're a global leader in fleet management and telematics solutions, dedicated to 
            transforming how organizations track, secure, and optimize their vehicles and assets worldwide.
          </p>
          <GlassButton size="lg">Our Mission</GlassButton>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2018, onSAT emerged from a simple yet powerful vision: to create a fleet management 
                solution that works anywhere on the planet, regardless of infrastructure limitations.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our founders, with extensive backgrounds in satellite communications and artificial intelligence, 
                recognized a critical gap in the market – existing solutions failed in remote areas of Africa and 
                other developing regions where reliable connectivity was most needed.
              </p>
              <p className="text-lg text-gray-600">
                Today, onSAT has grown into a global operation with a presence in over 35 countries, 
                serving organizations from small businesses to multinational corporations and governments.
                Our technology now tracks more than 250,000 vehicles worldwide, with particular strength
                across Africa and developing markets.
              </p>
            </div>
            <div className="relative h-[500px] bg-gray-200 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
                alt="Team meeting"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">onSAT by the Numbers</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our global impact continues to grow as we expand our reach and enhance our technology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do, from product development to customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="h-16 w-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Innovation</h3>
              <p className="text-gray-600">
                We consistently push the boundaries of what's possible in fleet management 
                technology, embracing new ideas and approaches to solve complex challenges.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="h-16 w-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Reliability</h3>
              <p className="text-gray-600">
                We build solutions that work consistently in the most challenging environments, 
                understanding that our customers depend on our technology for critical operations.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="h-16 w-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Global Perspective</h3>
              <p className="text-gray-600">
                We design our solutions with a deep understanding of diverse markets and 
                environments, ensuring they deliver value in any context around the world.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the experienced professionals guiding onSAT's vision and growth.
            </p>
          </div>

          <Carousel className="w-full max-w-7xl mx-auto" opts={{ align: "start", loop: true }}>
            <CarouselContent className="-ml-2 md:-ml-4">
              <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/4">
                <div className="bg-white rounded-xl overflow-hidden shadow-md h-[480px] flex flex-col">
                  <div className="h-64 relative">
                    <img 
                      src="/images/leadership/zuo-bruno.jpeg" 
                      alt="Zuo Bruno - CEO" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-1">Zuo Bruno</h3>
                    <p className="text-primary font-medium mb-4">Chief Executive Officer</p>
                    <p className="text-gray-600 text-sm flex-1">
                      Renowned Cyber Security Expert with extensive experience in information security and satellite communications technology.
                    </p>
                  </div>
                </div>
              </CarouselItem>

              <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/4">
                <div className="bg-white rounded-xl overflow-hidden shadow-md h-[480px] flex flex-col">
                  <div className="h-64 relative">
                    <img 
                      src="https://uploads.concordia.net/2018/09/06154357/Samba-Bathily_Picture_0.jpg" 
                      alt="Samba Bathily - Managing Director" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-1">Samba Bathily</h3>
                    <p className="text-primary font-medium mb-4">Managing Director</p>
                    <p className="text-gray-600 text-sm flex-1">
                      Global business leader with extensive experience in international markets and strategic partnerships across Africa and beyond.
                    </p>
                  </div>
                </div>
              </CarouselItem>

              <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/4">
                <div className="bg-white rounded-xl overflow-hidden shadow-md h-[480px] flex flex-col">
                  <div className="h-64 relative">
                    <img 
                      src="https://cdn-media.leanin.org/leanin-circles/2019-03-29/1553830200800/DA8F0386-5922-4F54-8787-C8C601519971.jpeg" 
                      alt="Sodo Bah - COO" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-1">Sodo Bah</h3>
                    <p className="text-primary font-medium mb-4">Chief Operations Officer</p>
                    <p className="text-gray-600 text-sm flex-1">
                      Pan-African leader with extensive experience in marketing and operations across multiple industries.
                    </p>
                  </div>
                </div>
              </CarouselItem>

              <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/4">
                <div className="bg-white rounded-xl overflow-hidden shadow-md h-[480px] flex flex-col">
                  <div className="h-64 relative">
                    <img 
                      src="https://media.licdn.com/dms/image/v2/C5603AQF5MNl6eXpJPQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1655097217225?e=1755129600&v=beta&t=7REBI41Uf0bapUNF-LCyG2L9jANnfS5bgK641pd8RyY" 
                      alt="Alex Aduobe - CTO" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-1">Alex Aduobe</h3>
                    <p className="text-primary font-medium mb-4">Chief Technology Officer</p>
                    <p className="text-gray-600 text-sm flex-1">
                      Technology visionary with expertise in AI, satellite communications, and scalable software architecture for global fleet management systems.
                    </p>
                  </div>
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>

      {/* Global Presence */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Global Presence</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              With offices and operations spanning multiple continents, we provide localized support with global expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {globalOffices.map((region, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">{region.region}</h3>
                <ul className="space-y-2 mb-6">
                  {region.locations.map((location, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg className="h-5 w-5 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {location}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Careers Section */}
      <div id="careers" className="py-20 px-4 bg-primary text-white">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl max-w-3xl mx-auto mb-10">
            We're always looking for talented individuals who are passionate about technology 
            and making a difference in fleet management worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlassButton size="lg">View Open Positions</GlassButton>
            <Link href="/culture">
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
                Our Culture
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Press Section */}
      <div id="press" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Press & Media</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest news, press releases, and media coverage about onSAT.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <div className="p-6">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mb-3">
                  Press Release
                </span>
                <h3 className="text-xl font-bold mb-3">onSAT Expands Operations to South America</h3>
                <p className="text-gray-500 mb-3">March 15, 2025</p>
                <p className="text-gray-600 mb-4">
                  onSAT Technologies announces the opening of its new regional headquarters in São Paulo, Brazil, 
                  marking a significant expansion in the South American market.
                </p>
                <a href="#" className="text-primary font-medium hover:underline">Read more →</a>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <div className="p-6">
                <span className="inline-block bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded mb-3">
                  Media Coverage
                </span>
                <h3 className="text-xl font-bold mb-3">Forbes: Top 10 Fleet Management Innovators</h3>
                <p className="text-gray-500 mb-3">February 22, 2025</p>
                <p className="text-gray-600 mb-4">
                  onSAT has been recognized as one of the Top 10 Fleet Management Innovators by Forbes for its 
                  groundbreaking satellite-based tracking solutions.
                </p>
                <a href="#" className="text-primary font-medium hover:underline">Read more →</a>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <div className="p-6">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mb-3">
                  Press Release
                </span>
                <h3 className="text-xl font-bold mb-3">onSAT Partners with Global Logistics Leader</h3>
                <p className="text-gray-500 mb-3">January 10, 2025</p>
                <p className="text-gray-600 mb-4">
                  onSAT announces a strategic partnership with one of the world's largest logistics companies 
                  to deploy its advanced fleet management solution across 20,000 vehicles.
                </p>
                <a href="#" className="text-primary font-medium hover:underline">Read more →</a>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button className="bg-primary text-white">View All Press Releases</Button>
          </div>
        </div>
      </div>

      {/* Blog Section */}
      <div id="blog" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest from Our Blog</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Insights, industry trends, and expert perspectives on fleet management and telematics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col h-full">
              <div className="h-48 bg-gray-200 rounded-t-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=2070&auto=format&fit=crop" 
                  alt="AI in Fleet Management" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow p-6 bg-gray-50 rounded-b-xl">
                <span className="text-gray-500 text-sm">March 18, 2025</span>
                <h3 className="text-xl font-bold my-2">How AI is Transforming Fleet Management in 2025</h3>
                <p className="text-gray-600 mb-4">
                  Explore the latest AI applications in fleet management and how they're driving efficiency and cost savings.
                </p>
                <a href="#" className="text-primary font-medium hover:underline">Read more →</a>
              </div>
            </div>

            <div className="flex flex-col h-full">
              <div className="h-48 bg-gray-200 rounded-t-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1529310399831-ed472b81d589?q=80&w=2069&auto=format&fit=crop" 
                  alt="Satellite Coverage" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow p-6 bg-gray-50 rounded-b-xl">
                <span className="text-gray-500 text-sm">March 10, 2025</span>
                <h3 className="text-xl font-bold my-2">Satellite Coverage: Why It Matters for Global Fleets</h3>
                <p className="text-gray-600 mb-4">
                  Discover why satellite-based tracking provides critical advantages for fleets operating in remote areas.
                </p>
                <a href="#" className="text-primary font-medium hover:underline">Read more →</a>
              </div>
            </div>

            <div className="flex flex-col h-full">
              <div className="h-48 bg-gray-200 rounded-t-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1580377968103-83bdee7175a1?q=80&w=2070&auto=format&fit=crop" 
                  alt="Fleet Security" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow p-6 bg-gray-50 rounded-b-xl">
                <span className="text-gray-500 text-sm">March 3, 2025</span>
                <h3 className="text-xl font-bold my-2">5 Essential Security Features for Modern Fleet Management</h3>
                <p className="text-gray-600 mb-4">
                  Learn about the critical security features that every fleet management system should include.
                </p>
                <a href="#" className="text-primary font-medium hover:underline">Read more →</a>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button className="bg-primary text-white">Visit Our Blog</Button>
          </div>
        </div>
      </div>
    </div>
  );
}