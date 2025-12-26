import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { setAuthToken, setUser } from '@/utils/auth';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/login`, formData);
      const { token, user } = response.data;
      
      setAuthToken(token);
      setUser(user);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">D</span>
              </div>
              <span className="text-3xl font-bold text-gray-800">digitalflake</span>
            </div>
            <p className="text-gray-600 mt-2">Welcome to Digitalflake admin</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email"
                  data-testid="login-email-input"
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter your password"
                    data-testid="login-password-input"
                    required
                    className="h-12 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="text-right">
                <Link to="#" className="text-sm text-purple-700 hover:text-purple-800 font-medium">
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                disabled={loading}
                data-testid="login-submit-button"
                className="w-full h-12 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-lg"
              >
                {loading ? 'Logging in...' : 'Log In'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link to="/signup" className="text-purple-700 hover:text-purple-800 font-semibold">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-purple-600 to-purple-900 p-12">
        <div className="text-center text-white relative">
          <div className="mb-8">
            <svg viewBox="0 0 200 300" className="w-64 h-96 mx-auto">
              <ellipse cx="100" cy="250" rx="60" ry="10" fill="rgba(255,255,255,0.1)" />
              <rect x="70" y="100" width="60" height="150" rx="30" fill="#4C9AFF" />
              <circle cx="100" cy="80" r="30" fill="#FFC670" />
              <path d="M 85 80 Q 85 65 100 65 Q 115 65 115 80" stroke="#2D3748" strokeWidth="2" fill="none" />
              <circle cx="92" cy="78" r="3" fill="#2D3748" />
              <circle cx="108" cy="78" r="3" fill="#2D3748" />
              <path d="M 92 88 Q 100 92 108 88" stroke="#2D3748" strokeWidth="2" fill="none" />
              <rect x="50" y="130" width="15" height="60" rx="7.5" fill="#FFC670" />
              <rect x="135" y="130" width="15" height="60" rx="7.5" fill="#FFC670" />
              <rect x="75" y="240" width="20" height="30" rx="10" fill="#2D3748" />
              <rect x="105" y="240" width="20" height="30" rx="10" fill="#2D3748" />
              <circle cx="160" cy="90" r="25" fill="#7C3AED" opacity="0.8">
                <animate attributeName="cy" values="90;70;90" dur="2s" repeatCount="indefinite" />
              </circle>
              <path d="M 160 85 L 165 95 L 155 95 Z" fill="white" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Manage Your Business</h2>
          <p className="text-lg text-purple-100">
            Access your dashboard and control your inventory
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;