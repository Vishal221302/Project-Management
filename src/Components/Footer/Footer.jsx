import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Globe,
  Shield,
  Award,
  TrendingUp,
  Download,
  ChevronRight,
  Apple,
  Users,
  Star
} from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Product': [
      { name: 'Features', href: '/features' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'API', href: '/api' },
      { name: 'Integrations', href: '/integrations' },
      { name: 'Roadmap', href: '/roadmap' }
    ],
    'Solutions': [
      { name: 'Marketing Teams', href: '/solutions/marketing' },
      { name: 'Development Teams', href: '/solutions/development' },
      { name: 'Remote Teams', href: '/solutions/remote' },
      { name: 'Enterprise', href: '/solutions/enterprise' },
      { name: 'Startups', href: '/solutions/startups' }
    ],
    'Resources': [
      { name: 'Documentation', href: '/docs' },
      { name: 'Help Center', href: '/help' },
      { name: 'Community', href: '/community' },
      { name: 'Blog', href: '/blog' },
      { name: 'Webinars', href: '/webinars' },
      { name: 'Templates', href: '/templates' }
    ],
    'Company': [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press Kit', href: '/press' },
      { name: 'Partners', href: '/partners' },
      { name: 'Contact', href: '/contact' }
    ]
  };

  const socialLinks = [
    { 
      icon: <Facebook className="w-4 h-4" />, 
      href: '#', 
      label: 'Facebook',
      color: 'hover:bg-blue-600'
    },
    { 
      icon: <Twitter className="w-4 h-4" />, 
      href: '#', 
      label: 'Twitter',
      color: 'hover:bg-blue-400'
    },
    { 
      icon: <Linkedin className="w-4 h-4" />, 
      href: '#', 
      label: 'LinkedIn',
      color: 'hover:bg-blue-700'
    },
    { 
      icon: <Instagram className="w-4 h-4" />, 
      href: '#', 
      label: 'Instagram',
      color: 'hover:bg-pink-600'
    },
    { 
      icon: <Youtube className="w-4 h-4" />, 
      href: '#', 
      label: 'YouTube',
      color: 'hover:bg-red-600'
    }
  ];

  const trustBadges = [
    { icon: <Shield className="w-4 h-4" />, text: 'SOC 2 Compliant' },
    { icon: <Award className="w-4 h-4" />, text: 'GDPR Ready' },
    { icon: <TrendingUp className="w-4 h-4" />, text: '99.9% Uptime' },
    { icon: <Globe className="w-4 h-4" />, text: 'Global Infrastructure' }
  ];

  const officeLocations = [
    { city: 'San Francisco', country: 'USA', phone: '+1 (555) 123-4567' },
    { city: 'New York', country: 'USA', phone: '+1 (555) 987-6543' },
    { city: 'London', country: 'UK', phone: '+44 20 7946 0958' },
    { city: 'Berlin', country: 'Germany', phone: '+49 30 901820' }
  ];

  // Trusted by companies logos (using placeholder company names)
  const trustedCompanies = [
    { name: 'TechCorp', color: 'bg-blue-500' },
    { name: 'GlobalSoft', color: 'bg-green-500' },
    { name: 'InnovateCo', color: 'bg-purple-500' },
    { name: 'DataFlow', color: 'bg-red-500' },
    { name: 'CloudSync', color: 'bg-indigo-500' },
    { name: 'FutureTech', color: 'bg-cyan-500' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* NEW ROW: Trusted by Companies */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left: Trusted by text */}
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                <Users className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-semibold">Trusted by 5,000+ teams worldwide</h3>
              </div>
              <p className="text-gray-400 text-sm">From startups to Fortune 500 companies</p>
            </div>

            {/* Right: Company logos */}
            <div className="flex items-center gap-6">
              {trustedCompanies.map((company, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div className={`w-10 h-10 ${company.color} rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                    <span className="text-white text-xs font-bold">
                      {company.name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-orange-700 to-orange-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Stay updated with ProjectFlow</h3>
              <p className="text-orange-100">Get the latest features, tips, and updates delivered to your inbox.</p>
            </div>
            <form className="flex gap-2 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-orange-200 focus:outline-none focus:ring-2 focus:ring-white flex-1 lg:w-64"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-orange-700 rounded-lg hover:bg-gray-100 font-semibold transition-colors flex items-center gap-2"
              >
                Subscribe
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Brand & Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Briefcase className="w-7 h-7" />
              </div>
              <div>
                <div className="text-2xl font-bold">ProjectFlow</div>
                <div className="text-sm text-gray-400">Project Management Reimagined</div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 max-w-lg text-lg">
              Empowering teams worldwide to collaborate, innovate, and deliver exceptional results through intuitive project management.
            </p>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                    {badge.icon}
                  </div>
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:text-white transition-all hover:scale-105 ${social.color}`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-800">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-2 group"
                      >
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Locations */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {officeLocations.map((office, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="font-semibold text-lg mb-2">{office.city}</div>
                <div className="text-gray-400 mb-1">{office.country}</div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-300">
                  <Phone className="w-3 h-3" />
                  <span className="text-sm">{office.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} ProjectFlow Inc. All rights reserved.
              </p>
              
              <div className="flex items-center gap-4 text-sm">
                <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </a>
                <a href="/security" className="text-gray-400 hover:text-white transition-colors">
                  Security
                </a>
                <a href="/compliance" className="text-gray-400 hover:text-white transition-colors">
                  Compliance
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Globe className="w-4 h-4" />
                <select className="bg-transparent border-none focus:outline-none cursor-pointer">
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="de">Deutsch</option>
                  <option value="fr">Français</option>
                </select>
              </div>
              
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors text-sm">
                <Download className="w-4 h-4" />
                Mobile Apps
              </button>
            </div>
          </div>

          {/* Legal Notice */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-xs max-w-3xl mx-auto">
              ProjectFlow is a registered trademark of ProjectFlow Inc. All other trademarks are the property of their respective owners. 
              Prices are exclusive of applicable taxes and fees. Subject to change without notice.
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors shadow-lg"
        aria-label="Back to top"
      >
        <ChevronRight className="w-5 h-5 transform -rotate-90" />
      </button>
    </footer>
  );
};

export default Footer;