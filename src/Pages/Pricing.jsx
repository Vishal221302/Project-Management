import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Check,
  X,
  Zap,
  Users,
  FileText,
  BarChart3,
  Shield,
  HelpCircle,
  Globe,
  Clock,
  Star,
  ChevronRight,
  ArrowRight,
  Briefcase,
  DollarSign,
  TrendingUp,
  Award,
  Headphones,
  Lock
} from 'lucide-react';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'yearly'
  const [activePlan, setActivePlan] = useState('standard'); // 'starter', 'standard', 'premium'

  // Pricing data
  const pricingPlans = {
    starter: {
      name: "Starter",
      tagline: "Perfect for small teams getting started",
      monthlyPrice: "$0",
      yearlyPrice: "$0",
      description: "Free forever for up to 5 users",
      cta: "Get Started Free",
      popular: false,
      features: [
        { text: "Up to 5 team members", included: true },
        { text: "3 active projects", included: true },
        { text: "Basic task management", included: true },
        { text: "File storage (1GB)", included: true },
        { text: "Basic support", included: true },
        { text: "Standard reports", included: true },
        { text: "Advanced analytics", included: false },
        { text: "Custom workflows", included: false },
        { text: "Priority support", included: false },
        { text: "Unlimited projects", included: false },
        { text: "White labeling", included: false },
        { text: "API access", included: false }
      ],
      color: "from-gray-500 to-gray-600"
    },
    standard: {
      name: "Standard",
      tagline: "Most popular for growing teams",
      monthlyPrice: "$19",
      yearlyPrice: "$190",
      yearlyPerMonth: "$15.83",
      description: "per user/month, billed annually",
      cta: "Start Free Trial",
      popular: true,
      features: [
        { text: "Up to 25 team members", included: true },
        { text: "Unlimited projects", included: true },
        { text: "Advanced task management", included: true },
        { text: "File storage (50GB)", included: true },
        { text: "Priority support", included: true },
        { text: "Advanced reports", included: true },
        { text: "Advanced analytics", included: true },
        { text: "Custom workflows", included: true },
        { text: "Team collaboration", included: true },
        { text: "Calendar integration", included: true },
        { text: "White labeling", included: false },
        { text: "API access", included: false }
      ],
      color: "from-orange-500 to-orange-600"
    },
    premium: {
      name: "Premium",
      tagline: "For large teams & enterprises",
      monthlyPrice: "$49",
      yearlyPrice: "$490",
      yearlyPerMonth: "$40.83",
      description: "per user/month, billed annually",
      cta: "Contact Sales",
      popular: false,
      features: [
        { text: "Unlimited team members", included: true },
        { text: "Unlimited projects", included: true },
        { text: "Advanced task management", included: true },
        { text: "File storage (500GB)", included: true },
        { text: "24/7 phone support", included: true },
        { text: "Custom reports", included: true },
        { text: "Advanced analytics", included: true },
        { text: "Custom workflows", included: true },
        { text: "Single sign-on (SSO)", included: true },
        { text: "Advanced security", included: true },
        { text: "White labeling", included: true },
        { text: "API access", included: true }
      ],
      color: "from-blue-500 to-blue-600"
    }
  };

  // Calculate savings
  const calculateSavings = (plan) => {
    const monthly = parseInt(pricingPlans[plan].monthlyPrice.replace('$', ''));
    const yearly = parseInt(pricingPlans[plan].yearlyPrice.replace('$', ''));
    if (monthly === 0) return 0;
    return Math.round(((monthly * 12 - yearly) / (monthly * 12)) * 100);
  };

  // FAQ data
  const faqs = [
    {
      question: "Can I switch plans later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! All paid plans come with a 14-day free trial. No credit card required for the trial."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for annual plans."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Absolutely. You can cancel your subscription at any time. We don't lock you into long-term contracts."
    },
    {
      question: "Do you offer discounts for nonprofits?",
      answer: "Yes, we offer special pricing for registered nonprofits. Contact our sales team for details."
    },
    {
      question: "How does the billing work?",
      answer: "For monthly plans, you're billed monthly. For annual plans, you're billed once a year with a discount."
    }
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
              <DollarSign className="w-4 h-4" />
              <span className="text-sm font-medium">Simple, Transparent Pricing</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
              Choose the Perfect Plan
              <span className="text-orange-600"> for Your Team</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Start for free, upgrade as you grow. All plans include our core features.
            </p>
          </div>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="bg-gray-100 p-1 rounded-xl inline-flex mx-auto">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-8 py-3 rounded-lg font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-800 shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-8 py-3 rounded-lg font-medium transition-all relative ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-gray-800 shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Yearly
                <span className="absolute -top-2 -right-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                  Save up to 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {Object.entries(pricingPlans).map(([planKey, plan]) => (
              <div
                key={planKey}
                className={`relative rounded-2xl border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                  plan.popular
                    ? 'border-orange-500 shadow-xl'
                    : 'border-gray-200 shadow-lg'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold text-sm">
                      MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className={`bg-gradient-to-r ${plan.color} p-8 rounded-t-2xl`}>
                  <div className="text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold">{plan.name}</h3>
                      {plan.popular && <Star className="w-5 h-5 fill-current" />}
                    </div>
                    <p className="text-white/80 mb-6">{plan.tagline}</p>
                    
                    <div className="mb-2">
                      <div className="flex items-baseline">
                        <span className="text-4xl lg:text-5xl font-bold">
                          {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                        </span>
                        {billingCycle === 'yearly' && plan.yearlyPerMonth && (
                          <span className="ml-2 text-xl text-white/80">
                            /month
                          </span>
                        )}
                      </div>
                      {billingCycle === 'yearly' && plan.yearlyPerMonth && (
                        <div className="text-sm text-white/60">
                          {plan.yearlyPerMonth} billed annually
                        </div>
                      )}
                      <div className="text-white/60 text-sm mt-1">
                        {plan.description}
                      </div>
                    </div>

                    {/* Savings for yearly */}
                    {billingCycle === 'yearly' && calculateSavings(planKey) > 0 && (
                      <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-sm">
                        <TrendingUp className="w-3 h-3" />
                        Save {calculateSavings(planKey)}%
                      </div>
                    )}
                  </div>
                </div>

                {/* Plan Features */}
                <div className="p-8">
                  <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-5 h-5 text-gray-400" />
                      <span className="font-medium text-gray-700">Features included:</span>
                    </div>
                    <div className="space-y-4">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          {feature.included ? (
                            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={feature.included ? "text-gray-700" : "text-gray-400"}>
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    to={plan.name === "Premium" ? "/contact" : "/signup"}
                    className={`block w-full text-center py-4 rounded-lg font-bold transition-all ${
                      plan.popular
                        ? 'bg-orange-600 text-white hover:bg-orange-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.cta}
                  </Link>

                  {/* Plan Info */}
                  <div className="mt-6 text-center text-sm text-gray-500">
                    {plan.name === "Starter" ? (
                      <span>Free forever • No credit card required</span>
                    ) : (
                      <span>Start 14-day free trial • Cancel anytime</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Detailed Feature Comparison
            </h2>
            <p className="text-xl text-gray-600">
              Compare all features across our plans
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-6 font-bold text-gray-800">Features</th>
                    <th className="text-center p-6 font-bold text-gray-800">Starter</th>
                    <th className="text-center p-6 font-bold text-orange-600">Standard</th>
                    <th className="text-center p-6 font-bold text-blue-600">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Team Members", starter: "Up to 5", standard: "Up to 25", premium: "Unlimited" },
                    { feature: "Active Projects", starter: "3", standard: "Unlimited", premium: "Unlimited" },
                    { feature: "File Storage", starter: "1 GB", standard: "50 GB", premium: "500 GB" },
                    { feature: "Task Management", starter: "✓", standard: "✓", premium: "✓" },
                    { feature: "Calendar View", starter: "✓", standard: "✓", premium: "✓" },
                    { feature: "Team Chat", starter: "✓", standard: "✓", premium: "✓" },
                    { feature: "Basic Reports", starter: "✓", standard: "✓", premium: "✓" },
                    { feature: "Advanced Analytics", starter: "✗", standard: "✓", premium: "✓" },
                    { feature: "Custom Workflows", starter: "✗", standard: "✓", premium: "✓" },
                    { feature: "Priority Support", starter: "✗", standard: "✓", premium: "✓" },
                    { feature: "24/7 Phone Support", starter: "✗", standard: "✗", premium: "✓" },
                    { feature: "Single Sign-On (SSO)", starter: "✗", standard: "✗", premium: "✓" },
                    { feature: "White Labeling", starter: "✗", standard: "✗", premium: "✓" },
                    { feature: "API Access", starter: "✗", standard: "✗", premium: "✓" },
                    { feature: "Custom SLAs", starter: "✗", standard: "✗", premium: "✓" }
                  ].map((row, index) => (
                    <tr key={index} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="p-6 font-medium text-gray-800">{row.feature}</td>
                      <td className="p-6 text-center">
                        <span className={row.starter === "✓" ? "text-green-600 font-bold" : 
                                        row.starter === "✗" ? "text-gray-400" : 
                                        "text-gray-700"}>
                          {row.starter}
                        </span>
                      </td>
                      <td className="p-6 text-center bg-orange-50">
                        <span className={row.standard === "✓" ? "text-green-600 font-bold" : 
                                        row.standard === "✗" ? "text-gray-400" : 
                                        "text-gray-700"}>
                          {row.standard}
                        </span>
                      </td>
                      <td className="p-6 text-center bg-blue-50">
                        <span className={row.premium === "✓" ? "text-green-600 font-bold" : 
                                        row.premium === "✗" ? "text-gray-400" : 
                                        "text-gray-700"}>
                          {row.premium}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about our pricing
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <HelpCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Trusted by Thousands of Teams
            </h2>
            <p className="text-xl text-gray-600">
              Join companies that trust ProjectFlow for their project management
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {[
              { icon: <Shield className="w-8 h-8" />, label: "Enterprise Security", desc: "SOC 2 compliant" },
              { icon: <Globe className="w-8 h-8" />, label: "Global Infrastructure", desc: "99.9% uptime SLA" },
              { icon: <Clock className="w-8 h-8" />, label: "24/7 Support", desc: "Always available" },
              { icon: <Lock className="w-8 h-8" />, label: "Data Protection", desc: "GDPR compliant" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="font-bold text-gray-800 mb-1">{item.label}</div>
                <div className="text-gray-600 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-lg text-gray-600 italic mb-6">
              "ProjectFlow has transformed how our team manages projects. The pricing is transparent and the value we get from the Standard plan is incredible. Highly recommended!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"></div>
              <div>
                <div className="font-bold text-gray-800">Jessica Parker</div>
                <div className="text-gray-600">Director of Operations, TechScale Inc.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-orange-100 mb-10 max-w-3xl mx-auto">
            Join 5,000+ teams that trust ProjectFlow for their project management needs. Start free today.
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
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-medium text-lg"
            >
              <Headphones className="w-5 h-5" />
              Contact Sales
            </Link>
          </div>
          
          <div className="mt-10 text-orange-200">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>14-day free trial</span>
              </div>
              <div className="hidden sm:block h-6 w-px bg-orange-400"></div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>No credit card required</span>
              </div>
              <div className="hidden sm:block h-6 w-px bg-orange-400"></div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Cancel anytime</span>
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

export default Pricing;