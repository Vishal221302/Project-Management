import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Calendar,
  Users,
  FileText,
  BarChart3,
  MessageSquare,
  Share2,
  Clock,
  Bell,
  Zap,
  Shield,
  Globe,
  Smartphone,
  Check,
  ChevronRight,
  ArrowRight,
  Play,
  Search,
  Filter,
  Eye,
  Download,
  TrendingUp,
  PieChart,
  LineChart,
  Layers,
  Kanban,
  GanttChart,
  Workflow,
  Inbox,
  NotepadText,
  Clock4
} from 'lucide-react';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

const Features = () => {
  const [activeTab, setActiveTab] = useState('all');

  // All Features Data
  const allFeatures = {
    projectTracking: {
      title: "Project Tracking",
      icon: <Target className="w-8 h-8" />,
      color: "from-blue-500 to-blue-600",
      description: "Real-time project monitoring with comprehensive dashboards",
      details: [
        {
          title: "Gantt Charts",
          description: "Visual timeline of project tasks and dependencies",
          icon: <GanttChart className="w-5 h-5" />
        },
        {
          title: "Milestone Tracking",
          description: "Set and track key project milestones",
          icon: <Target className="w-5 h-5" />
        },
        {
          title: "Progress Monitoring",
          description: "Real-time progress tracking for all projects",
          icon: <TrendingUp className="w-5 h-5" />
        },
        {
          title: "Critical Path Analysis",
          description: "Identify tasks that impact project timelines",
          icon: <Workflow className="w-5 h-5" />
        }
      ]
    },
    taskManagement: {
      title: "Task Management",
      icon: <Layers className="w-8 h-8" />,
      color: "from-green-500 to-green-600",
      description: "Organize, assign, and track tasks with ease",
      details: [
        {
          title: "Kanban Boards",
          description: "Drag-and-drop task management",
          icon: <Kanban className="w-5 h-5" />
        },
        {
          title: "Priority Levels",
          description: "Set priority levels (High, Medium, Low)",
          icon: <Bell className="w-5 h-5" />
        },
        {
          title: "Dependencies",
          description: "Link dependent tasks automatically",
          icon: <Workflow className="w-5 h-5" />
        },
        {
          title: "Recurring Tasks",
          description: "Set up repeating tasks automatically",
          icon: <Clock4 className="w-5 h-5" />
        }
      ]
    },
    calendarView: {
      title: "Calendar View",
      icon: <Calendar className="w-8 h-8" />,
      color: "from-purple-500 to-purple-600",
      description: "Visual scheduling across all projects and team members",
      details: [
        {
          title: "Unified Calendar",
          description: "All projects and tasks in one calendar",
          icon: <Calendar className="w-5 h-5" />
        },
        {
          title: "Team Availability",
          description: "View team members' schedules and availability",
          icon: <Users className="w-5 h-5" />
        },
        {
          title: "Deadline Tracking",
          description: "Visual deadline indicators and alerts",
          icon: <Clock className="w-5 h-5" />
        },
        {
          title: "Calendar Sync",
          description: "Sync with Google Calendar, Outlook, etc.",
          icon: <Globe className="w-5 h-5" />
        }
      ]
    },
    teamCollaboration: {
      title: "Team Collaboration",
      icon: <Users className="w-8 h-8" />,
      color: "from-orange-500 to-orange-600",
      description: "Seamless communication and teamwork tools",
      details: [
        {
          title: "Team Chat",
          description: "Real-time messaging and group discussions",
          icon: <MessageSquare className="w-5 h-5" />
        },
        {
          title: "@Mentions",
          description: "Tag team members in tasks and comments",
          icon: <Inbox className="w-5 h-5" />
        },
        {
          title: "Video Meetings",
          description: "Built-in video conferencing",
          icon: <Play className="w-5 h-5" />
        },
        {
          title: "Team Workspaces",
          description: "Dedicated spaces for each team",
          icon: <Users className="w-5 h-5" />
        }
      ]
    },
    fileSharing: {
      title: "File Sharing",
      icon: <Share2 className="w-8 h-8" />,
      color: "from-red-500 to-red-600",
      description: "Centralized document management and sharing",
      details: [
        {
          title: "Central Storage",
          description: "All project files in one secure place",
          icon: <FileText className="w-5 h-5" />
        },
        {
          title: "Version Control",
          description: "Track document versions and changes",
          icon: <NotepadText className="w-5 h-5" />
        },
        {
          title: "Real-time Collaboration",
          description: "Multiple team members can edit simultaneously",
          icon: <Users className="w-5 h-5" />
        },
        {
          title: "Access Control",
          description: "Set permissions for files and folders",
          icon: <Shield className="w-5 h-5" />
        }
      ]
    },
    reportsAnalytics: {
      title: "Reports & Analytics",
      icon: <BarChart3 className="w-8 h-8" />,
      color: "from-indigo-500 to-indigo-600",
      description: "Data-driven insights for better decision making",
      details: [
        {
          title: "Custom Reports",
          description: "Create reports tailored to your needs",
          icon: <PieChart className="w-5 h-5" />
        },
        {
          title: "Real-time Dashboards",
          description: "Live data visualization dashboards",
          icon: <LineChart className="w-5 h-5" />
        },
        {
          title: "Export Options",
          description: "Export reports as PDF, Excel, or CSV",
          icon: <Download className="w-5 h-5" />
        },
        {
          title: "Predictive Analytics",
          description: "AI-powered project forecasting",
          icon: <Zap className="w-5 h-5" />
        }
      ]
    }
  };

  const features = Object.values(allFeatures);

  // Feature categories for tabs
  const categories = [
    { id: 'all', label: 'All Features' },
    { id: 'planning', label: 'Planning', features: ['projectTracking', 'taskManagement', 'calendarView'] },
    { id: 'collaboration', label: 'Collaboration', features: ['teamCollaboration', 'fileSharing'] },
    { id: 'analytics', label: 'Analytics', features: ['reportsAnalytics'] }
  ];

  // Filter features based on active tab
  const filteredFeatures = activeTab === 'all' 
    ? features 
    : features.filter(feature => {
        const category = categories.find(cat => cat.id === activeTab);
        return category?.features?.some(featId => 
          Object.keys(allFeatures).find(key => key === featId) === 
          Object.keys(allFeatures).find(key => allFeatures[key].title === feature.title)
        );
      });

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
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Powerful Features</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
              Everything Your Team Needs
              <span className="text-orange-600"> to Succeed</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Comprehensive project management tools designed to streamline your workflow, boost productivity, and drive success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-orange-600 hover:text-orange-600 transition-colors font-medium"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Navigation Tabs */}
      <section id="features" className="py-8 bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === category.id
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-orange-600 hover:bg-gray-50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Feature Header */}
                <div className={`bg-gradient-to-r ${feature.color} p-8`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-white/80">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature Details */}
                <div className="p-8">
                  <div className="space-y-6">
                    {feature.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 flex-shrink-0">
                          {detail.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 mb-1">
                            {detail.title}
                          </h4>
                          <p className="text-gray-600">
                            {detail.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              How We Compare
            </h2>
            <p className="text-xl text-gray-600">
              See why teams choose ProjectFlow over other tools
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-6 font-bold text-gray-800">Features</th>
                    <th className="text-center p-6 font-bold text-gray-800">ProjectFlow</th>
                    <th className="text-center p-6 font-bold text-gray-800">Tool A</th>
                    <th className="text-center p-6 font-bold text-gray-800">Tool B</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "All-in-One Platform", projectflow: "✓", toolA: "Limited", toolB: "✗" },
                    { feature: "Real-time Analytics", projectflow: "✓", toolA: "Basic", toolB: "✓" },
                    { feature: "Team Collaboration", projectflow: "Advanced", toolA: "Basic", toolB: "Limited" },
                    { feature: "Mobile App", projectflow: "✓", toolA: "✓", toolB: "✗" },
                    { feature: "Custom Workflows", projectflow: "✓", toolA: "Limited", toolB: "✓" },
                    { feature: "24/7 Support", projectflow: "✓", toolA: "Business Hours", toolB: "Limited" },
                    { feature: "Free Trial", projectflow: "14 days", toolA: "7 days", toolB: "None" }
                  ].map((row, index) => (
                    <tr key={index} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="p-6 font-medium text-gray-800">{row.feature}</td>
                      <td className="p-6 text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-green-100 text-green-600 rounded-full font-bold">
                          {row.projectflow}
                        </span>
                      </td>
                      <td className="p-6 text-center text-gray-600">
                        {row.toolA}
                      </td>
                      <td className="p-6 text-center text-gray-600">
                        {row.toolB}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Platform Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                One Platform,<br />
                <span className="text-orange-600">Endless Possibilities</span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                ProjectFlow brings all your project management needs together in one seamless platform. No more switching between tools or dealing with disconnected systems.
              </p>
              
              <div className="space-y-4">
                {[
                  "All features work together seamlessly",
                  "Single source of truth for all project data",
                  "Real-time updates across all tools",
                  "Unified user experience",
                  "Consistent design and workflows"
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
                Experience Integrated Platform
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="relative">
              {/* Platform Integration Visual */}
              <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-xl">
                {/* Center Hub */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-32 h-32 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
                    <div className="text-center">
                      <div className="text-white text-xl font-bold">ProjectFlow</div>
                      <div className="text-white/80 text-sm">Hub</div>
                    </div>
                  </div>
                </div>
                
                {/* Surrounding Features */}
                <div className="relative h-96">
                  {[
                    { top: "10%", left: "10%", feature: "Tasks", color: "bg-blue-500" },
                    { top: "10%", right: "10%", feature: "Calendar", color: "bg-purple-500" },
                    { top: "50%", left: "5%", feature: "Chat", color: "bg-green-500" },
                    { top: "50%", right: "5%", feature: "Files", color: "bg-red-500" },
                    { bottom: "10%", left: "20%", feature: "Reports", color: "bg-indigo-500" },
                    { bottom: "10%", right: "20%", feature: "Analytics", color: "bg-pink-500" }
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`absolute w-20 h-20 ${item.color} rounded-xl flex items-center justify-center text-white font-bold shadow-lg`}
                      style={{
                        top: item.top,
                        left: item.left,
                        right: item.right,
                        bottom: item.bottom
                      }}
                    >
                      {item.feature}
                    </div>
                  ))}
                  
                  {/* Connecting Lines */}
                  <svg className="absolute inset-0 w-full h-full" style={{ zIndex: -1 }}>
                    {Array(6).fill(0).map((_, i) => (
                      <line
                        key={i}
                        x1="50%"
                        y1="50%"
                        x2={[20, 80, 15, 85, 30, 70][i] + "%"}
                        y2={[15, 15, 50, 50, 85, 85][i] + "%"}
                        stroke="#f97316"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Access Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                {/* Mobile Mockup */}
                <div className="relative w-64 mx-auto lg:mx-0">
                  <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl blur-xl opacity-20"></div>
                  <div className="relative bg-gray-900 rounded-3xl p-4 shadow-2xl">
                    <div className="bg-gray-800 rounded-2xl p-4 mb-4">
                      <div className="flex justify-between items-center mb-4">
                        <div className="text-white font-bold">ProjectFlow</div>
                        <div className="text-gray-400 text-sm">2:30 PM</div>
                      </div>
                      
                      {/* Mobile App Content */}
                      <div className="space-y-3">
                        <div className="bg-gray-700 rounded-lg p-3">
                          <div className="text-white text-sm font-medium">Active Projects</div>
                          <div className="text-2xl font-bold text-white">12</div>
                        </div>
                        
                        <div className="space-y-2">
                          {['Design Review', 'Team Meeting', 'Report Deadline'].map((task, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg">
                              <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-green-500' : idx === 1 ? 'bg-blue-500' : 'bg-red-500'}`}></div>
                              <div className="text-white text-sm">{task}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                Work From Anywhere
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                Access all ProjectFlow features on your mobile device. Manage projects, communicate with your team, and track progress on the go.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Full-featured iOS and Android apps",
                  "Real-time notifications",
                  "Offline mode support",
                  "Mobile-optimized interface",
                  "Biometric authentication"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-orange-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 384 512">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                  </svg>
                  App Store
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 512 512">
                    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Project Management?
          </h2>
          <p className="text-xl text-orange-100 mb-10 max-w-3xl mx-auto">
            Experience all these powerful features with our 14-day free trial. No credit card required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-700 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-bold text-lg shadow-xl"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              to="/demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-medium text-lg"
            >
              <Play className="w-5 h-5" />
              Watch Features Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Features;