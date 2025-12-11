// Pages/VerifyEmail.jsx
import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Mail, CheckCircle, XCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const VerifyEmailPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { verifyEmail } = useContext(AuthContext);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const verify = async () => {
      try {
        setIsLoading(true);
        const result = await verifyEmail(token);
        
        if (result.success) {
          setIsVerified(true);
          setTimeout(() => {
            navigate('/dashboard');
          }, 3000);
        }
      } catch (err) {
        setError('Verification failed. The link may have expired.');
      } finally {
        setIsLoading(false);
      }
    };

    verify();
  }, [token, navigate, verifyEmail]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          {isLoading ? (
            <div className="py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-6"></div>
              <h2 className="text-xl font-bold text-gray-700 mb-2">Verifying your email</h2>
              <p className="text-gray-600">Please wait while we verify your email address...</p>
            </div>
          ) : isVerified ? (
            <div className="py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-700 mb-3">Email Verified!</h2>
              <p className="text-gray-600 mb-8">
                Your email has been successfully verified. Redirecting to dashboard...
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-6"></div>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 text-orange-700 hover:text-orange-800 font-medium"
              >
                Go to dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="py-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <XCircle className="w-10 h-10 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-700 mb-3">Verification Failed</h2>
              <p className="text-gray-600 mb-8">
                {error || 'Unable to verify your email address. The verification link may have expired.'}
              </p>
              <div className="space-y-4">
                <button
                  onClick={() => window.location.reload()}
                  className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
                >
                  Try Again
                </button>
                <Link
                  to="/login"
                  className="inline-block w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Back to login
                </Link>
              </div>
            </div>
          )}

          {/* Help Section */}
          {!isLoading && !isVerified && (
            <div className="mt-8 pt-8 border-t border-gray-200 text-left">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-700 mb-1">Need help?</h4>
                  <p className="text-sm text-gray-600">
                    If you're having trouble verifying your email, please check your spam folder or{' '}
                    <a href="mailto:support@projectflow.com" className="text-orange-700 hover:text-orange-800">
                      contact support
                    </a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;