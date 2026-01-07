import React from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const handleGoogleLogin = () => {
    // Simulate Google OAuth flow
    const mockUser: User = {
      id: 'google-123',
      name: 'Jane Foodie',
      email: 'jane@example.com',
      picture: 'https://picsum.photos/seed/foodie/200/200'
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8 text-center space-y-6">
          <div className="bg-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-orange-200 rotate-3">
            <i className="fa-solid fa-utensils text-white text-4xl"></i>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Smart Food Manager</h1>
            <p className="text-gray-500">Cook smarter, waste less, eat better.</p>
          </div>

          <div className="space-y-4 pt-4">
            <button 
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-xl hover:bg-gray-50 transition-all space-x-3 shadow-sm active:scale-95"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
              <span>Continue with Google</span>
            </button>
            <p className="text-xs text-gray-400 italic px-4">
              Join thousands of users optimizing their kitchen efficiency with AI.
            </p>
          </div>
        </div>
        
        <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
          <p className="text-sm text-gray-500">
            By signing in, you agree to our <span className="text-orange-600 font-semibold">Terms of Service</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
