import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-100 shadow-lg dark:bg-gray-900  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo / App Name */}
        <div className="text-lg font-bold text-gray-900 dark:text-gray-100 transition-colors duration-300">
            {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white"
        >
          {/* Optional abstract hand/user icon */}
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-amber-400 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
            3H
          </div>

          {/* Logo Text */}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-amber-500 hover:scale-105 transition-transform duration-300">
            3-Hands
          </span>
        </Link>
        </div>

        {/* Social Media Links */}
        <div className="flex space-x-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaFacebookF size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaTwitter size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaLinkedinIn size={20} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-gray-500 dark:text-gray-400 text-sm transition-colors duration-300">
          &copy; {new Date().getFullYear()} My App. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
