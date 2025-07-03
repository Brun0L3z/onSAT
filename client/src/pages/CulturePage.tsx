import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlassButton } from "@/components/ui/glass-button";
import { Heart, Users, Globe, Lightbulb, Target, Award, Coffee, Gamepad2 } from "lucide-react";

export default function CulturePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjAuNSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-10"></div>
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Culture
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Building the future of fleet management through innovation, collaboration, and shared values
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GlassButton size="lg">Join Our Team</GlassButton>
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
                View Open Positions
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These values guide everything we do, from product development to customer relationships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Innovation First</h3>
                <p className="text-gray-600">
                  We constantly push boundaries, embracing new technologies and creative solutions to solve complex fleet management challenges.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Team Collaboration</h3>
                <p className="text-gray-600">
                  We believe in the power of diverse perspectives and work together across departments to achieve exceptional results.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Global Impact</h3>
                <p className="text-gray-600">
                  We're committed to making a positive difference worldwide through sustainable technology and responsible business practices.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Customer Obsession</h3>
                <p className="text-gray-600">
                  Our customers' success is our success. We go above and beyond to deliver exceptional value and support.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Excellence</h3>
                <p className="text-gray-600">
                  We set high standards for ourselves and continuously strive for excellence in everything we deliver.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Integrity</h3>
                <p className="text-gray-600">
                  We conduct business with honesty, transparency, and ethical principles in all our interactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Work Environment Section */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Life at onSAT</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We've created an environment where innovation thrives and our team members can do their best work
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Flexible Work Environment</h3>
                  <p className="text-gray-600">
                    Hybrid and remote work options, flexible hours, and a focus on work-life balance to help you thrive both personally and professionally.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Continuous Learning</h3>
                  <p className="text-gray-600">
                    Professional development budget, conference attendance, online courses, and mentorship programs to accelerate your career growth.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Collaborative Culture</h3>
                  <p className="text-gray-600">
                    Open communication, cross-functional teams, and regular knowledge sharing sessions that foster innovation and creativity.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Gamepad2 className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Fun & Wellness</h3>
                  <p className="text-gray-600">
                    Team building events, wellness programs, game rooms, and social activities that help build strong relationships and reduce stress.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h3>
                <p className="text-blue-800">
                  To revolutionize fleet management through innovative satellite-powered solutions that connect the world's vehicles and enable smarter, safer, and more efficient operations.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-4">Our Vision</h3>
                <p className="text-green-800">
                  To be the global leader in fleet management technology, empowering businesses worldwide to optimize their operations while contributing to a more sustainable future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits & Perks</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive benefits to support your health, growth, and happiness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Health & Wellness</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Comprehensive health insurance</li>
                  <li>• Dental and vision coverage</li>
                  <li>• Mental health support</li>
                  <li>• Fitness membership</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Financial Benefits</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Competitive salary</li>
                  <li>• Performance bonuses</li>
                  <li>• Stock options</li>
                  <li>• Retirement planning</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Time Off</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Generous PTO policy</li>
                  <li>• Paid holidays</li>
                  <li>• Sabbatical options</li>
                  <li>• Parental leave</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Development</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Learning budget</li>
                  <li>• Conference attendance</li>
                  <li>• Certification support</li>
                  <li>• Career coaching</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Team Diversity Section */}
      <div className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Diversity & Inclusion</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We believe that diverse teams create better solutions and foster innovation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-lg font-medium text-gray-900 mb-2">Countries Represented</div>
              <p className="text-gray-600">Our global team brings diverse perspectives from around the world</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">40%</div>
              <div className="text-lg font-medium text-gray-900 mb-2">Women in Leadership</div>
              <p className="text-gray-600">We're committed to gender equality at all levels of our organization</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">25+</div>
              <div className="text-lg font-medium text-gray-900 mb-2">Languages Spoken</div>
              <p className="text-gray-600">Our multilingual team serves customers in their native languages</p>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Join Our Team?</h3>
            <p className="text-lg mb-6 text-blue-100">
              We're always looking for passionate individuals who want to make a difference in the world of fleet management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GlassButton size="lg" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                View Open Positions
              </GlassButton>
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
                Contact HR Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}