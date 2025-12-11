import React, { useState, useContext } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Chrome,
  Github,
  Apple,
  Globe,
  Smartphone,
  Fingerprint,
  Shield,
  Key
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLeftSection from '../Components/Auth/AuthLeftSection';
import { AuthContext } from '../context/AuthContext'; // Import AuthContext

const LoginPage = () => {
  const { login } = useContext(AuthContext); // Get login function from context
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  // Updated demo users to match your authService
  const demoUsers = [
    { email: 'admin@projectflow.com', password: 'admin123', role: 'Administrator' },
    { email: 'manager@projectflow.com', password: 'manager123', role: 'Project Manager' },
    { email: 'developer@projectflow.com', password: 'developer123', role: 'Developer' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({}); // Clear previous errors
    
    // Use the login function from AuthContext
    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      setShowSuccess(true);
      setTimeout(() => {
        setIsLoading(false);
        // Redirect to dashboard
        navigate('/dashboard');
      }, 1500);
    } else {
      setErrors({ general: 'Invalid email or password' });
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (email, password) => {
    setFormData({ email, password, rememberMe: false });
    setIsLoading(true);
    setErrors({}); // Clear previous errors
    
    // Use the login function from AuthContext
    const result = await login(email, password);
    
    if (result.success) {
      setShowSuccess(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate('/dashboard');
      }, 1500);
    } else {
      setErrors({ general: 'Invalid email or password' });
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    console.log('Initiating Google login...');
    alert('Redirecting to Google authentication...');
  };

  const handleForgotPassword = () => {
    console.log('Forgot password clicked');
    navigate('/forgot-password');
  };

  const socialLoginOptions = [
    { id: 'google', label: 'Continue with Google', icon: <Chrome className="w-5 h-5" />, color: 'bg-white border hover:bg-gray-50', textColor: 'text-gray-700', onClick: handleGoogleLogin },
    { id: 'github', label: 'Continue with GitHub', icon: <Github className="w-5 h-5" />, color: 'bg-gray-900 hover:bg-gray-800', textColor: 'text-white', onClick: () => alert('GitHub login') },
    { id: 'apple', label: 'Continue with Apple', icon: <Apple className="w-5 h-5" />, color: 'bg-black hover:bg-gray-900', textColor: 'text-white', onClick: () => alert('Apple login') },
    { id: 'microsoft', label: 'Continue with Microsoft', icon: <Globe className="w-5 h-5" />, color: 'bg-blue-600 hover:bg-blue-700', textColor: 'text-white', onClick: () => alert('Microsoft login') }
  ];

  const authMethods = [
    { icon: <Fingerprint className="w-5 h-5" />, label: 'Biometric Login', onClick: () => alert('Biometric authentication') },
    { icon: <Smartphone className="w-5 h-5" />, label: 'Mobile App', onClick: () => alert('Open mobile app') },
    { icon: <Key className="w-5 h-5" />, label: 'SSO Login', onClick: () => alert('Single Sign-On') }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col overflow-hidden">
      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Login Successful!</h3>
            <p className="text-gray-600 mb-6">Redirecting to dashboard...</p>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col lg:flex-row h-screen">
        {/* Left Side - Fixed Height (50%) */}
        <div className="lg:w-1/2 lg:h-screen lg:sticky lg:top-0">
          <AuthLeftSection />
        </div>

        {/* Right Side - Scrollable Content (50%) */}
        <div className="lg:w-1/2 lg:h-screen lg:overflow-y-auto">
          <div className="p-8 lg:p-12 flex flex-col justify-center min-h-full">
            <div className="max-w-md mx-auto w-full">
              {/* Header */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-700">
                  Welcome Back
                </h2>
                <p className="text-gray-600 mt-2">
                  Sign in to access your projects and team
                </p>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {socialLoginOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={option.onClick}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg ${option.color} ${option.textColor} transition-colors`}
                  >
                    {option.icon}
                    <span className="text-sm font-medium hidden sm:inline">
                      {option.label.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center my-6">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="px-4 text-sm text-gray-500">Or continue with</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {errors.general && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-red-700">{errors.general}</p>
                    </div>
                  </div>
                )}

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors ${
                        errors.email ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="admin@projectflow.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-sm text-orange-700 hover:text-orange-800 font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors ${
                        errors.password ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>

                {/* Remember Me & 2FA */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => alert('Enable 2FA')}
                    className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800"
                  >
                    <Shield className="w-4 h-4" />
                    Enable 2FA
                  </button>
                </div>

                {/* Sign In Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <ArrowRight className="w-5 h-5" />
                      Sign In
                    </>
                  )}
                </button>

                {/* Demo Accounts */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Try Demo Accounts:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {demoUsers.map((user, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleDemoLogin(user.email, user.password)}
                        className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
                      >
                        <User className="w-5 h-5 text-gray-500 mb-1" />
                        <span className="text-xs font-medium text-gray-700">{user.role}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Additional Auth Methods */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Other Ways to Sign In</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {authMethods.map((method, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={method.onClick}
                        className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        {method.icon}
                        <span className="text-xs text-gray-600 mt-1">{method.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </form>

              {/* Sign Up Link */}
              <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                <p className="text-gray-600">
                  Don't have an account?
                  <Link
                    to="/signup"
                    className="ml-1 text-orange-700 hover:text-orange-800 font-medium"
                  >
                    Sign up for free
                  </Link>
                </p>
              </div>

              {/* Security Info */}
              <div className="mt-6 mb-8 lg:mb-0 flex items-center justify-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  <span>256-bit encryption</span>
                </div>
                <div className="h-3 w-px bg-gray-300"></div>
                <span>GDPR compliant</span>
                <div className="h-3 w-px bg-gray-300"></div>
                <span>Privacy focused</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="lg:hidden bg-white border-t border-gray-200 p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>© 2024 ProjectFlow</span>
          <div className="flex items-center gap-4">
            <button className="hover:text-gray-800">Privacy</button>
            <button className="hover:text-gray-800">Terms</button>
            <button className="hover:text-gray-800">Help</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;