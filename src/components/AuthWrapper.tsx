import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import LoginModal from './LoginModal';
import RegisterModal from './RegisterModal';

interface AuthWrapperProps {
  children: React.ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // If user is authenticated, show the main app
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // If not authenticated, show the welcome screen with auth options
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Logo/App Name */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Project Manager
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Organize your projects, track your progress, and achieve your goals
          </p>
        </div>

        {/* Features */}
        <div className="mb-8 space-y-3">
          <div className="flex items-center justify-center space-x-3 text-gray-700 dark:text-gray-300">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Create and manage projects</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-gray-700 dark:text-gray-300">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Track tasks and deadlines</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-gray-700 dark:text-gray-300">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span>Monitor progress with analytics</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-gray-700 dark:text-gray-300">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <span>Access from anywhere, anytime</span>
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => setShowLoginModal(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200 shadow-lg hover:shadow-xl"
          >
            Sign In
          </button>
          <button
            onClick={() => setShowRegisterModal(true)}
            className="w-full bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400 font-medium py-3 px-6 rounded-lg border-2 border-blue-600 dark:border-blue-400 transition duration-200 shadow-lg hover:shadow-xl"
          >
            Create Account
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          <p>Your data is secure and private</p>
          <p className="mt-1">Sign up now and start organizing your projects!</p>
        </div>
      </div>

      {/* Modals */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToRegister={() => {
          setShowLoginModal(false);
          setShowRegisterModal(true);
        }}
      />

      <RegisterModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSwitchToLogin={() => {
          setShowRegisterModal(false);
          setShowLoginModal(true);
        }}
      />
    </div>
  );
};

export default AuthWrapper;
