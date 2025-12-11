import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Zap,
  Users,
  CreditCard,
  Shield,
  Globe,
  Smartphone,
  FileText,
  BarChart3,
  Lock,
  Download,
  Share2,
  Bell,
  Calendar,
  MessageSquare,
  ArrowRight,
  CheckCircle,
  XCircle,
  PlayCircle,
  BookOpen
} from 'lucide-react';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedItems, setExpandedItems] = useState(new Set());

  // FAQ Categories
  const categories = [
    { id: 'all', label: 'All Questions', icon: <HelpCircle className="w-5 h-5" /> },
    { id: 'getting-started', label: 'Getting Started', icon: <Zap className="w-5 h-5" /> },
    { id: 'account', label: 'Account & Billing', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'team', label: 'Team & Collaboration', icon: <Users className="w-5 h-5" /> },
    { id: 'features', label: 'Features', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'security', label: 'Security & Privacy', icon: <Shield className="w-5 h-5" /> }
  ];

  // All FAQ Questions
  const allFAQs = [
    // Getting Started Questions
    {
      id: 1,
      question: "How does ProjectFlow work?",
      answer: "ProjectFlow is a comprehensive project management platform that helps teams plan, track, and deliver projects. It combines task management, team collaboration, file sharing, and analytics in one intuitive interface. You create projects, add tasks, assign them to team members, set deadlines, and track progress through our visual dashboards.",
      category: 'getting-started',
      popular: true
    },
    {
      id: 2,
      question: "Is there a free version?",
      answer: "Yes! ProjectFlow offers a free Starter plan that includes: • Up to 5 team members • 3 active projects • Basic task management • 1GB file storage • Basic support • The free plan is available forever with no credit card required.",
      category: 'getting-started',
      popular: true
    },
    {
      id: 3,
      question: "How do I create my first project?",
      answer: "Creating your first project is simple: 1. Sign up for a free account 2. Click 'Create Project' on your dashboard 3. Give your project a name and description 4. Add team members (invite via email) 5. Start adding tasks and setting milestones You can also use our project templates to get started faster.",
      category: 'getting-started'
    },
    {
      id: 4,
      question: "Do you offer a free trial?",
      answer: "Yes, all paid plans come with a 14-day free trial. During the trial, you get full access to all features of the selected plan. No credit card is required to start the trial. You can upgrade, downgrade, or cancel anytime.",
      category: 'getting-started',
      popular: true
    },

    // Account & Billing Questions
    {
      id: 5,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely through PCI-compliant payment processors.",
      category: 'account'
    },
    {
      id: 6,
      question: "Can I change my plan later?",
      answer: "Absolutely! You can upgrade or downgrade your plan at any time. When you upgrade, you get immediate access to new features. When you downgrade, the changes take effect at the end of your current billing cycle. We prorate charges so you only pay for what you use.",
      category: 'account',
      popular: true
    },
    {
      id: 7,
      question: "How do I cancel my subscription?",
      answer: "To cancel your subscription: 1. Go to Account Settings > Billing 2. Click 'Cancel Subscription' 3. Confirm your cancellation Your subscription will remain active until the end of your current billing period. You can cancel anytime, and we don't charge cancellation fees.",
      category: 'account'
    },
    {
      id: 8,
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee for all annual plans. If you're not satisfied with ProjectFlow, contact our support team within 30 days of purchase for a full refund. Monthly plans can be canceled anytime without penalty.",
      category: 'account'
    },
    {
      id: 9,
      question: "How do billing cycles work?",
      answer: "We offer monthly and annual billing cycles. Monthly plans are billed every 30 days. Annual plans are billed once per year and offer significant savings (up to 20%). You can switch between monthly and annual billing at any time.",
      category: 'account'
    },

    // Team & Collaboration Questions
    {
      id: 10,
      question: "How do I add team members?",
      answer: "To add team members: 1. Go to your project or workspace 2. Click 'Invite Team Members' 3. Enter their email addresses 4. Choose their role (Admin, Member, Viewer) 5. Send the invitation Team members will receive an email to join. Free plan supports up to 5 members, paid plans support more.",
      category: 'team',
      popular: true
    },
    {
      id: 11,
      question: "What roles and permissions are available?",
      answer: "We offer three main roles: • Admin: Full access to all features and settings • Member: Can create and edit tasks, upload files, comment • Viewer: Read-only access to view projects and tasks You can customize permissions for each project or workspace.",
      category: 'team'
    },
    {
      id: 12,
      question: "Can I collaborate with external clients?",
      answer: "Yes! You can invite external clients as 'Guests' with limited access. Guests can only see specific projects you share with them, and you can control what they can view and edit. This is great for client collaboration while keeping other projects private.",
      category: 'team'
    },
    {
      id: 13,
      question: "How does team chat work?",
      answer: "ProjectFlow includes built-in team chat for real-time communication. You can: • Create channels for different projects or topics • Send direct messages to team members • Share files in chat • Use @mentions to get someone's attention • Search chat history All chat messages are saved and searchable.",
      category: 'team'
    },

    // Features Questions
    {
      id: 14,
      question: "Can I use ProjectFlow on mobile?",
      answer: "Yes! We have full-featured iOS and Android apps available in the App Store and Google Play. The mobile app includes: • Task management • Team chat • File access • Notifications • Offline mode All features are optimized for mobile use.",
      category: 'features'
    },
    {
      id: 15,
      question: "Do you offer project templates?",
      answer: "Yes, we offer pre-built templates for common project types: • Software development • Marketing campaigns • Event planning • Product launches • Content creation You can also save your own projects as templates to reuse.",
      category: 'features'
    },
    {
      id: 16,
      question: "Can I integrate with other tools?",
      answer: "ProjectFlow integrates with popular tools including: • Google Calendar & Drive • Slack • Microsoft Teams • GitHub • Jira (import) • Zapier (for custom integrations) We're constantly adding new integrations based on user feedback.",
      category: 'features'
    },
    {
      id: 17,
      question: "How do reports and analytics work?",
      answer: "Our analytics dashboard provides real-time insights: • Project progress tracking • Team workload analysis • Time tracking reports • Budget vs actual comparisons • Custom report builder You can export reports as PDF, Excel, or CSV files.",
      category: 'features'
    },

    // Security & Privacy Questions
    {
      id: 18,
      question: "Is my data secure?",
      answer: "Yes, security is our top priority. We use: • 256-bit SSL encryption for all data • SOC 2 Type II certified infrastructure • Regular security audits • Two-factor authentication • GDPR compliance Your data is backed up daily and stored in secure AWS data centers.",
      category: 'security',
      popular: true
    },
    {
      id: 19,
      question: "Where is my data stored?",
      answer: "All customer data is stored in secure AWS data centers located in the United States (US-East-1 region). We use multiple availability zones for redundancy and high availability. Data is never transferred to third parties without your consent.",
      category: 'security'
    },
    {
      id: 20,
      question: "Can I export my data?",
      answer: "Yes, you can export all your data at any time. We provide: • Project data export (JSON/CSV) • File downloads • Report exports • Full account data download This ensures you always have access to your information, even if you choose to leave.",
      category: 'security'
    }
  ];

  // Filter FAQs based on search and category
  const filteredFAQs = allFAQs.filter(faq => {
    const matchesSearch = searchTerm === '' || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Popular FAQs (for quick access)
  const popularFAQs = allFAQs.filter(faq => faq.popular);

  const toggleFAQ = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setActiveCategory('all');
  };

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
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Help Center</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
              Frequently Asked Questions
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Find quick answers to common questions about ProjectFlow. Can't find what you need? Contact our support team.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for answers..."
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none shadow-lg"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>50,000+ questions answered</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <span>Available in 5 languages</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-orange-600" />
                <span>24/7 support available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Questions */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Most Popular Questions
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularFAQs.map((faq) => (
                <button
                  key={faq.id}
                  onClick={() => {
                    setActiveCategory(faq.category);
                    setExpandedItems(new Set([faq.id]));
                    document.getElementById(`faq-${faq.id}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white p-4 rounded-xl text-left hover:shadow-lg transition-shadow border border-gray-200 hover:border-orange-300"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      {faq.category === 'getting-started' && <Zap className="w-4 h-4 text-orange-600" />}
                      {faq.category === 'account' && <CreditCard className="w-4 h-4 text-orange-600" />}
                      {faq.category === 'team' && <Users className="w-4 h-4 text-orange-600" />}
                      {faq.category === 'security' && <Shield className="w-4 h-4 text-orange-600" />}
                    </div>
                    <span className="text-sm font-medium text-gray-600">
                      {categories.find(cat => cat.id === faq.category)?.label}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-800">{faq.question}</h3>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Categories */}
              <div className="lg:w-1/4">
                <div className="sticky top-24">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-800 mb-4">Categories</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setActiveCategory(category.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                            activeCategory === category.id
                              ? 'bg-orange-600 text-white'
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {category.icon}
                          <span>{category.label}</span>
                        </button>
                      ))}
                    </div>
                    
                    <div className="mt-8 pt-8 border-t border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-4">Quick Links</h4>
                      <div className="space-y-3">
                        <Link to="/docs" className="flex items-center gap-2 text-gray-600 hover:text-orange-600">
                          <BookOpen className="w-4 h-4" />
                          <span>Documentation</span>
                        </Link>
                        <Link to="/tutorials" className="flex items-center gap-2 text-gray-600 hover:text-orange-600">
                          <PlayCircle className="w-4 h-4" />
                          <span>Video Tutorials</span>
                        </Link>
                        <Link to="/contact" className="flex items-center gap-2 text-gray-600 hover:text-orange-600">
                          <MessageSquare className="w-4 h-4" />
                          <span>Contact Support</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Content */}
              <div className="lg:w-3/4">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {activeCategory === 'all' ? 'All Questions' : 
                       categories.find(cat => cat.id === activeCategory)?.label}
                    </h2>
                    <p className="text-gray-600">
                      {filteredFAQs.length} questions found
                    </p>
                  </div>
                  {(searchTerm || activeCategory !== 'all') && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                    >
                      Clear filters
                    </button>
                  )}
                </div>

                {filteredFAQs.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-2xl">
                    <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      No questions found
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Try a different search term or browse all categories
                    </p>
                    <button
                      onClick={clearFilters}
                      className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                    >
                      View All Questions
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredFAQs.map((faq) => (
                      <div
                        key={faq.id}
                        id={`faq-${faq.id}`}
                        className="bg-gray-50 rounded-2xl overflow-hidden"
                      >
                        <button
                          onClick={() => toggleFAQ(faq.id)}
                          className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-orange-600 flex-shrink-0">
                              {faq.popular ? <Zap className="w-5 h-5" /> : <HelpCircle className="w-5 h-5" />}
                            </div>
                            <div>
                              <h3 className="text-lg font-medium text-gray-800 mb-1">
                                {faq.question}
                              </h3>
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-500">
                                  {categories.find(cat => cat.id === faq.category)?.label}
                                </span>
                                {faq.popular && (
                                  <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                                    Popular
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          {expandedItems.has(faq.id) ? (
                            <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </button>
                        
                        {expandedItems.has(faq.id) && (
                          <div className="px-6 pb-6">
                            <div className="pl-14">
                              <div className="prose prose-orange max-w-none">
                                <p className="text-gray-600 whitespace-pre-line">
                                  {faq.answer}
                                </p>
                              </div>
                              
                              {/* Related Actions */}
                              <div className="mt-6 pt-6 border-t border-gray-200">
                                <div className="flex flex-wrap gap-3">
                                  {faq.category === 'getting-started' && faq.id === 1 && (
                                    <Link
                                      to="/signup"
                                      className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm"
                                    >
                                      Try It Free
                                    </Link>
                                  )}
                                  {faq.category === 'account' && (
                                    <Link
                                      to="/pricing"
                                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-300 hover:text-orange-600 text-sm"
                                    >
                                      View Pricing
                                    </Link>
                                  )}
                                  <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-300 hover:text-orange-600 text-sm">
                                    <MessageSquare className="w-4 h-4" />
                                    Still have questions?
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Still Need Help Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-8 lg:p-12 text-white">
              <div className="text-center">
                <MessageSquare className="w-12 h-12 mx-auto mb-6 text-white/80" />
                <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                  Still Need Help?
                </h2>
                <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
                  Our support team is here to help you get the most out of ProjectFlow.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {[
                    {
                      icon: <BookOpen className="w-6 h-6" />,
                      title: "Documentation",
                      description: "Detailed guides and tutorials",
                      action: "Browse Docs",
                      link: "/docs"
                    },
                    {
                      icon: <PlayCircle className="w-6 h-6" />,
                      title: "Video Tutorials",
                      description: "Step-by-step video guides",
                      action: "Watch Videos",
                      link: "/tutorials"
                    },
                    {
                      icon: <Users className="w-6 h-6" />,
                      title: "Community",
                      description: "Connect with other users",
                      action: "Join Community",
                      link: "/community"
                    }
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={item.link}
                      className="bg-white/10 p-6 rounded-xl hover:bg-white/20 transition-colors"
                    >
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-orange-200 text-sm mb-4">{item.description}</p>
                      <div className="text-white font-medium">{item.action} →</div>
                    </Link>
                  ))}
                </div>
                
                <div className="pt-8 border-t border-white/20">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-orange-700 rounded-lg hover:bg-gray-100 font-medium"
                    >
                      Contact Support
                    </Link>
                    <a
                      href="mailto:support@projectflow.com"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 font-medium"
                    >
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Quick Tips for Getting Started
            </h2>
            <p className="text-xl text-gray-600">
              Make the most of ProjectFlow with these helpful tips
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FileText className="w-6 h-6" />,
                title: "Use Templates",
                description: "Start with pre-built project templates"
              },
              {
                icon: <Bell className="w-6 h-6" />,
                title: "Set Reminders",
                description: "Enable notifications for deadlines"
              },
              {
                icon: <Share2 className="w-6 h-6" />,
                title: "Invite Early",
                description: "Add team members from day one"
              },
              {
                icon: <Calendar className="w-6 h-6" />,
                title: "Plan Ahead",
                description: "Use calendar view for scheduling"
              }
            ].map((tip, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 mx-auto mb-4">
                  {tip.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{tip.title}</h3>
                <p className="text-gray-600 text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default FAQ;