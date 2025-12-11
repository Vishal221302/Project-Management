import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Check, 
  BarChart3, 
  Users, 
  Calendar, 
  FileText, 
  Target,
  Zap,
  Shield,
  Globe,
  Briefcase,
  TrendingUp,
  Clock,
  MessageSquare,
  Smartphone,
  Cloud,
  Star,
  ChevronRight
} from 'lucide-react';

import Footer from '../Components/Footer/Footer';
import Navbar from '../Components/Navbar/Navbar';

const Home = () => {
  // Features data
  const features = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Real-time Analytics",
      description: "Get instant insights with comprehensive dashboards and reports."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description: "Work together seamlessly with chat, comments, and file sharing."
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Smart Scheduling",
      description: "Automated scheduling and deadline tracking with smart reminders."
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Document Management",
      description: "Centralized document storage with version control and sharing."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Goal Tracking",
      description: "Set and track project goals with measurable milestones."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Automation",
      description: "Automate repetitive tasks and workflows to save time."
    }
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "ProjectFlow transformed how our team works. We've increased productivity by 40%.",
      author: "Sarah Johnson",
      role: "CTO, TechCorp",
      rating: 5
    },
    {
      quote: "The best project management tool we've used. Intuitive and powerful.",
      author: "Michael Chen",
      role: "Product Manager, InnovateCo",
      rating: 5
    },
    {
      quote: "Implementation was seamless. Our teams adopted it immediately.",
      author: "Priya Sharma",
      role: "Operations Lead, GlobalSoft",
      rating: 5
    }
  ];

  // Statistics
  const stats = [
    { label: "Projects Managed", value: "10,000+" },
    { label: "Active Teams", value: "5,000+" },
    { label: "Tasks Completed", value: "2M+" },
    { label: "Customer Satisfaction", value: "98%" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6">
                <span className="text-sm font-medium">✨ Trusted by 5,000+ teams</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Streamline Your Projects with
                <span className="text-yellow-300"> ProjectFlow</span>
              </h1>
              
              <p className="text-xl text-orange-100 mb-8 lg:mb-10">
                The all-in-one platform for modern project management. Plan, track, and deliver projects faster with intelligent tools built for teams of all sizes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-700 rounded-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1 font-bold text-lg shadow-lg"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Link>
                
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-bold text-lg"
                >
                  View Live Demo
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-10">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-10 h-10 bg-white/20 rounded-full border-2 border-orange-700"></div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold">Join 5,000+ teams worldwide</div>
                  <div className="text-orange-200">From startups to enterprises</div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Dashboard Screenshot Mockup */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="bg-gray-800 p-4 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-gray-300 text-sm ml-4">dashboard.projectflow.com</div>
                </div>
                
                <div className="p-6">
                  {/* Mock Dashboard Content */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {['Project Health', 'Team Activity', 'Milestones'].map((item, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600 mb-2">{item}</div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-orange-500 rounded-full"
                            style={{ width: `${[80, 65, 90][idx]}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Recent Projects</h3>
                      <span className="text-sm text-gray-600">View All →</span>
                    </div>
                    <div className="space-y-3">
                      {['Website Redesign', 'Mobile App Launch', 'Q4 Marketing'].map((project, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-white rounded border">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span>{project}</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            {['2 days left', 'On track', 'Ahead'][idx]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-orange-600">98%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <div className="text-sm text-gray-600 mt-1">40% faster</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Everything You Need for Project Success
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools designed to streamline your workflow and boost team productivity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl lg:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-lg text-orange-200">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                Powerful Dashboard at Your Fingertips
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Get a bird's-eye view of all your projects with our intuitive dashboard. Track progress, monitor team performance, and make data-driven decisions.
              </p>
              
              <div className="space-y-6">
                {[
                  "Real-time project health monitoring",
                  "Customizable widgets and reports",
                  "Team workload balancing",
                  "Automated progress tracking"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
              >
                Try Dashboard Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="relative">
              {/* Another Dashboard Mockup */}
              <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-gray-800 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300 font-medium">Project Dashboard</span>
                  </div>
                  <div className="text-sm text-gray-500">Updated just now</div>
                </div>
                
                <div className="p-6">
                  {/* Chart mockup */}
                  <div className="h-48 bg-gray-800 rounded-lg mb-6 flex items-end gap-1 p-4">
                    {[40, 60, 75, 90, 65, 85, 95].map((height, idx) => (
                      <div 
                        key={idx}
                        className="flex-1 bg-gradient-to-t from-orange-500 to-orange-600 rounded-t"
                        style={{ height: `${height}%` }}
                      ></div>
                    ))}
                  </div>
                  
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="text-sm text-gray-400">Active Projects</div>
                      <div className="text-2xl font-bold text-white">12</div>
                    </div>
                    <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="text-sm text-gray-400">Tasks Today</div>
                      <div className="text-2xl font-bold text-white">48</div>
                    </div>
                    <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="text-sm text-gray-400">Team Online</div>
                      <div className="text-2xl font-bold text-white">24</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Loved by Teams Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers have to say
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6 text-lg">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{testimonial.author}</div>
                    <div className="text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Project Management?
          </h2>
          <p className="text-xl text-orange-100 mb-10 max-w-3xl mx-auto">
            Join thousands of teams who have revolutionized their workflow with ProjectFlow
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-700 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-bold text-lg shadow-xl"
            >
              Start 14-Day Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-medium text-lg"
            >
              Schedule a Demo
              <MessageSquare className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="mt-10 text-orange-200">
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>No credit card required</span>
              </div>
              <div className="h-6 w-px bg-orange-400"></div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>Free 14-day trial</span>
              </div>
              <div className="h-6 w-px bg-orange-400"></div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;