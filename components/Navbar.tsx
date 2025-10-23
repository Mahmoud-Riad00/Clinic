import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { HospitalIcon } from './icons/HospitalIcon';

export const Navbar: React.FC = () => {
  const { isAdmin, logout } = useAuth();
  const [isMenuOpen, setMenuOpen] = useState(false);

  // Classes for desktop view
  const desktopLinkClass = "px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors";
  const desktopActiveLinkClass = "px-3 py-2 rounded-md text-sm font-medium text-white bg-primary-600 dark:bg-primary-500";

  // Classes for mobile view
  const mobileLinkClass = "block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors";
  const mobileActiveLinkClass = "block px-3 py-2 rounded-md text-base font-medium text-white bg-primary-600 dark:bg-primary-500";

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 text-primary-600 dark:text-primary-400" onClick={closeMenu}>
               <HospitalIcon className="h-8 w-8"/>
               <span className="font-bold text-xl">ClinicDir</span>
            </NavLink>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/" className={({ isActive }) => isActive ? desktopActiveLinkClass : desktopLinkClass}>Home</NavLink>
                <NavLink to="/about" className={({ isActive }) => isActive ? desktopActiveLinkClass : desktopLinkClass}>About Us</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? desktopActiveLinkClass : desktopLinkClass}>Contact Us</NavLink>
                {isAdmin && (
                  <NavLink to="/admin" className={({ isActive }) => isActive ? desktopActiveLinkClass : desktopLinkClass}>Admin</NavLink>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
             {isAdmin && (
                <button onClick={logout} className="hidden md:block px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">Logout</button>
              )}
            <ThemeToggle />
            <div className="md:hidden">
              <button
                onClick={() => setMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 focus:outline-none"
                aria-controls="mobile-menu"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={({ isActive }) => isActive ? mobileActiveLinkClass : mobileLinkClass} onClick={closeMenu}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? mobileActiveLinkClass : mobileLinkClass} onClick={closeMenu}>About Us</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? mobileActiveLinkClass : mobileLinkClass} onClick={closeMenu}>Contact Us</NavLink>
            {isAdmin && (
              <>
                <div className="border-t border-gray-200 dark:border-slate-700 my-2"></div>
                <NavLink to="/admin" className={({ isActive }) => isActive ? mobileActiveLinkClass : mobileLinkClass} onClick={closeMenu}>Admin</NavLink>
                <button 
                  onClick={() => { logout(); closeMenu(); }} 
                  className={`${mobileLinkClass} w-full text-left`}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};