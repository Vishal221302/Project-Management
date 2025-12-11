import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Users, 
  Zap, 
  Heart, 
  Award, 
  Globe,
  TrendingUp,
  Shield,
  Lightbulb,
  Rocket,
  Building,
  Clock,
  Star,
  ChevronRight,
  ArrowRight,
  Briefcase,
  Check
} from 'lucide-react';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

const About = () => {
  // Team members
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      image: "AJ",
      bio: "Former project manager with 15+ years experience in tech.",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Sarah Miller",
      role: "Head of Product",
      image: "SM",
      bio: "Product strategist passionate about user experience.",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "David Chen",
      role: "CTO",
      image: "DC",
      bio: "Full-stack developer with expertise in scalable systems.",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Priya Sharma",
      role: "Head of Customer Success",
      image: "PS",
      bio: "Customer-centric leader with 10+ years in SaaS.",
      linkedin: "#",
      twitter: "#"
    }
  ];

  // Values
  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration First",
      description: "We believe great things happen when teams work together seamlessly."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "Constantly improving and innovating to solve real problems."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer Obsession",
      description: "Our customers' success is our ultimate measure of success."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Integrity",
      description: "Transparent, honest, and ethical in everything we do."
    }
  ];

  // Milestones
  const milestones = [
    { year: "2020", title: "Founded", description: "Started with a vision to simplify project management" },
    { year: "2021", title: "Beta Launch", description: "First 100 customers onboarded" },
    { year: "2022", title: "Series A", description: "Raised $5M to accelerate growth" },
    { year: "2023", title: "10K+ Customers", description: "Reached milestone of 10,000 active teams" },
    { year: "2024", title: "Global Expansion", description: "Expanded to 50+ countries worldwide" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full mb-6">
              <Building className="w-4 h-4" />
              <span className="text-sm font-medium">Our Story</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
              Building the Future of
              <span className="text-orange-600"> Project Management</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              We're on a mission to help teams do their best work. Simple, powerful tools that bring clarity to complexity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
              >
                Join Our Mission
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/careers"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-orange-600 hover:text-orange-600 transition-colors font-medium"
              >
                <Users className="w-4 h-4" />
                Join Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                Our Journey
              </h2>
              
              <div className="space-y-6">
                <p className="text-lg text-gray-600">
                  ProjectFlow was born from frustration. Our founder, Alex Johnson, spent 15 years managing projects across tech companies and constantly struggled with clunky, complicated tools.
                </p>
                
                <p className="text-lg text-gray-600">
                  In 2020, after one too many late nights wrestling with spreadsheets and disconnected tools, Alex decided there had to be a better way. He gathered a small team of passionate engineers and designers who shared his vision.
                </p>
                
                <p className="text-lg text-gray-600">
                  We started with a simple question: <span className="font-semibold text-orange-600">"What if project management tools were actually a joy to use?"</span> That question became our guiding light.
                </p>
                
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                  <p className="text-lg text-gray-700 italic">
                    "We believe that when tools get out of the way, teams can do their best work. That's why we built ProjectFlow - to make project management feel effortless."
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">AJ</div>
                    <div>
                      <div className="font-bold text-gray-800">Alex Johnson</div>
                      <div className="text-sm text-gray-600">Founder & CEO</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-orange-300"></div>
                
                <div className="space-y-12 pl-8">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="relative">
                      <div className="absolute -left-12 top-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                        {milestone.year}
                      </div>
                      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built This Tool */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Why We Built ProjectFlow
            </h2>
            <p className="text-xl text-gray-600">
              We saw three major problems that teams were facing every day
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Problem 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Too Many Tools
              </h3>
              <p className="text-gray-600 mb-4">
                Teams were using 8+ different tools for project management, causing fragmentation and inefficiency.
              </p>
              <ul className="space-y-2">
                {['Separate task trackers', 'Disconnected chat apps', 'Different file storage', 'Multiple reporting tools'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <div className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center">
                      <X className="w-2 h-2 text-red-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Problem 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Steep Learning Curve
              </h3>
              <p className="text-gray-600 mb-4">
                Existing tools were complex and required weeks of training, slowing down team adoption.
              </p>
              <ul className="space-y-2">
                {['Complex interfaces', 'Overwhelming features', 'Lengthy onboarding', 'Constant need for training'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <div className="w-4 h-4 bg-orange-100 rounded-full flex items-center justify-center">
                      <X className="w-2 h-2 text-orange-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Problem 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Lack of Insights
              </h3>
              <p className="text-gray-600 mb-4">
                Managers couldn't get clear visibility into project health and team performance.
              </p>
              <ul className="space-y-2">
                {['No real-time analytics', 'Manual reporting', 'Poor visibility', 'Reactive management'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center">
                      <X className="w-2 h-2 text-blue-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Solution */}
          <div className="mt-16 bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-8 lg:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Our Solution: One Platform for Everything
              </h3>
              <p className="text-xl text-orange-100 mb-8">
                ProjectFlow brings together all the tools your team needs in one intuitive, powerful platform.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "All-in-One", desc: "Tasks, chat, docs, and analytics in one place" },
                  { title: "Intuitive Design", desc: "Beautiful interface that anyone can use immediately" },
                  { title: "Smart Insights", desc: "AI-powered analytics for better decisions" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/10 p-6 rounded-xl">
                    <div className="text-2xl font-bold mb-2">{item.title}</div>
                    <div className="text-orange-200">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 lg:p-12 rounded-3xl">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                To empower every team to do their best work by providing tools that are powerful yet simple, comprehensive yet intuitive.
              </p>
              <ul className="space-y-4">
                {[
                  "Make project management accessible to everyone",
                  "Reduce administrative overhead by 50%",
                  "Help teams deliver projects 40% faster",
                  "Create tools that people actually enjoy using"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-orange-50 to-white p-8 lg:p-12 rounded-3xl">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                <Globe className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Vision
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                A world where every team, regardless of size or industry, has access to world-class project management tools that help them achieve their full potential.
              </p>
              <div className="space-y-6">
                <div>
                  <div className="text-2xl font-bold text-orange-600 mb-2">2025</div>
                  <p className="text-gray-700">Serve 100,000+ teams worldwide</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600 mb-2">2027</div>
                  <p className="text-gray-700">Expand to 100+ countries with localized solutions</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600 mb-2">2030</div>
                  <p className="text-gray-700">Become the default project management platform for SMBs globally</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              These principles guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section (Optional but Recommended) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Passionate people building the future of work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="p-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6">
                    {member.image}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <div className="text-orange-600 font-medium mb-4">
                    {member.role}
                  </div>
                  <p className="text-gray-600 text-sm mb-6">
                    {member.bio}
                  </p>
                  <div className="flex gap-3">
                    <a href={member.linkedin} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href={member.twitter} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200">
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Join Team CTA */}
          <div className="mt-16 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 lg:p-12 text-white text-center">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Want to Join Our Team?
              </h3>
              <p className="text-xl text-gray-300 mb-8">
                We're always looking for talented people who share our passion for building great products.
              </p>
              <Link
                to="/careers"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors font-bold"
              >
                View Open Positions
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Experience Better Project Management?
          </h2>
          <p className="text-xl text-orange-100 mb-10 max-w-3xl mx-auto">
            Join thousands of teams who trust ProjectFlow to help them do their best work.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-700 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-bold text-lg shadow-xl"
            >
              Start Free Trial
              <Rocket className="w-5 h-5" />
            </Link>
            
            <Link
              to="/demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-medium text-lg"
            >
              Schedule a Demo
              <Briefcase className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

// Need X icon component
const X = ({ className }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

// Need LinkedIn icon component
const Linkedin = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Need Twitter icon component
const Twitter = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

export default About;