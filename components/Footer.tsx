import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Footer: React.FC = () => {
  const { isAdmin } = useAuth();

  return (
    <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {isAdmin ? (
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} ClinicDir. All rights reserved.
          </p>
        ) : (
          <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {new Date().getFullYear()} ClinicDir. All rights reserved.
            </p>
            <Link
              to="/login"
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Admin Sign In
            </Link>
          </div>
        )}
      </div>
    </footer>
  );
};
