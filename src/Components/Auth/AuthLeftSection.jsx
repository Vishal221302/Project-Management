import React from 'react';
import {
  Briefcase,
  CheckCircle,
  Users,
  BarChart3,
  Shield
} from 'lucide-react';

const AuthLeftSection = () => {
  const features = [
    {
      icon: <CheckCircle className="w-4 h-4" />,
      title: "Track Progress",
      description: "Monitor project milestones and deadlines"
    },
    {
      icon: <Users className="w-4 h-4" />,
      title: "Team Collaboration",
      description: "Work seamlessly with your team members"
    },
    {
      icon: <BarChart3 className="w-4 h-4" />,
      title: "Analytics Dashboard",
      description: "Gain insights with real-time analytics"
    }
  ];

  const stats = [
    { value: "10K+", label: "Active Projects" },
    { value: "50K+", label: "Team Members" },
    { value: "99%", label: "Satisfaction Rate" }
  ];

  const securityInfo = [
    "Enterprise-grade security",
    "GDPR compliant",
    "24/7 Support"
  ];

  return (
    <div className="h-full bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white p-8 lg:p-12 flex flex-col justify-between">
      <div className='h-full flex flex-col'>
        {/* Brand Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold">ProjectFlow</span>
        </div>

        {/* Hero Content */}
        <div className="mb-8 lg:mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">
            Welcome to ProjectFlow
          </h1>
          <p className="text-orange-100 text-lg">
            Streamline your project management with our powerful platform
          </p>
        </div>

        {/* Features List */}
        <div className="space-y-6 mb-8">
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

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-orange-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Info (Desktop only) */}
      <div className="hidden lg:block">
        <div className="flex items-center gap-4 text-sm text-orange-200">
          <Shield className="w-4 h-4" />
          {securityInfo.map((info, index) => (
            <React.Fragment key={index}>
              <span>{info}</span>
              {index < securityInfo.length - 1 && (
                <div className="h-4 w-px bg-orange-300"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuthLeftSection;