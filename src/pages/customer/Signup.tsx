import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Leaf, UserPlus, AlertCircle, Phone, Mail, User, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Signup: React.FC = () => {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Parse redirect query param
  const searchParams = new URLSearchParams(location.search);
  const redirectPath = searchParams.get('redirect') || '';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectPath ? `/${redirectPath}` : '/dashboard');
    }
  }, [isAuthenticated, navigate, redirectPath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await register(name, email, password, phone);
      if (!result.success) {
        setError(result.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-stone-100 min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl border border-stone-200 shadow-md">
        
        {/* Logo and Header */}
        <div className="text-center">
          <div className="flex justify-center items-center space-x-2">
            <Leaf className="h-10 w-10 text-emerald-800 fill-emerald-800" />
            <span className="font-serif font-bold text-3xl tracking-wide text-stone-900">
              FarmFresh <span className="text-emerald-700">Dairy</span>
            </span>
          </div>
          <h2 className="mt-6 text-2xl font-serif font-bold text-stone-900">
            Create an Account
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Join the FarmFresh family and get organic goodness delivered.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded flex items-start space-x-2 text-xs sm:text-sm text-red-700 animate-shake">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Full Name</label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-stone-300 p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition pl-10"
                placeholder="Rahul Sharma"
              />
              <User className="h-4 w-4 text-stone-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-stone-300 p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition pl-10"
                placeholder="rahul@example.com"
              />
              <Mail className="h-4 w-4 text-stone-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Phone Number (For Delivery Updates)</label>
            <div className="relative">
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                title="Please enter a 10 digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-stone-300 p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition pl-10"
                placeholder="9876543210"
              />
              <Phone className="h-4 w-4 text-stone-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-stone-300 p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition pl-10"
                placeholder="Minimum 6 characters"
              />
              <Lock className="h-4 w-4 text-stone-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div className="text-xs text-stone-400 leading-normal bg-stone-50 p-2 rounded border">
            *Demo Note: You can use any password. We support local mock accounts. Type <code className="bg-stone-100 px-1 border font-bold text-stone-600 rounded">user123</code> to match demo presets.
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-lg shadow-md transition flex items-center justify-center space-x-2 text-base mt-2 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white"></div>
            ) : (
              <>
                <UserPlus className="h-5 w-5" />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t text-sm text-stone-500">
          <span>Already have an account? </span>
          <Link to="/login" className="text-emerald-800 font-bold hover:underline">
            Sign In
          </Link>
        </div>

      </div>
    </div>
  );
};
