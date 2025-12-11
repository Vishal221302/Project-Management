import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Briefcase } from 'lucide-react';

const SignupLeftSection = () => {
  const features = [
    {
      icon: <Check className="w-4 h-4" />,
      title: "Free 14-day trial",
      description: "No credit card required"
    },
    {
      icon: <Check className="w-4 h-4" />,
      title: "Unlimited projects",
      description: "For teams of all sizes"
    },
    {
      icon: <Check className="w-4 h-4" />,
      title: "24/7 support",
      description: "Dedicated customer service"
    }
  ];

  return (
    <div className="lg:w-full h-full bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white p-8 lg:p-12 flex flex-col">
      <div className="h-full flex flex-col">
        {/* Back Button */}
        <Link to="/" className="flex items-center gap-2 mb-8">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>

        {/* Hero Content */}
        <div className="mb-8 lg:mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">
            Join ProjectFlow Today
          </h1>
          <p className="text-orange-100 text-lg">
            Start managing your projects efficiently with thousands of teams worldwide
          </p>
        </div>

        {/* Features List */}
        <div className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-1">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-orange-100">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-auto p-4 bg-white/10 rounded-lg">
          <p className="text-orange-200 italic">
            "ProjectFlow transformed how our team collaborates. We've increased productivity by 40%."
          </p>
          <div className="flex items-center gap-3 mt-3">
            <div className="w-8 h-8 bg-white/20 rounded-full"></div>
            <div>
              <div className="font-medium">Sarah Johnson</div>
              <div className="text-sm text-orange-200">CTO, TechCorp</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupLeftSection;