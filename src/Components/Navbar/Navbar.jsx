import { useEffect, useState } from 'react';
import { FaBars, FaXmark, FaSun, FaMoon } from 'react-icons/fa6';
import { NavLink } from 'react-router-dom';


export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Users', path: '/users' },
  ];

  const activeClass = "text-amber-500 dark:text-blue-400 font-semibold";

  return (
    <header className="bg-slate-100 dark:bg-gray-900 shadow-lg fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <NavLink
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
        </NavLink>


        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              className={({ isActive }) =>
                `text-gray-900 dark:text-white hover:text-amber-500 transition ${isActive ? activeClass : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Language selector */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded px-2 py-1"
          >
            <option value="en">EN</option>
            <option value="ar">AR</option>
          </select>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-2 text-xl text-gray-900 dark:text-white hover:text-amber-500 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center lg:hidden gap-2">
          {/* Theme toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-gray-900 dark:text-white text-xl hover:text-amber-500 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-900 dark:text-white text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`lg:hidden absolute w-full bg-white dark:bg-gray-800 shadow-md transition-all duration-300 ease-in-out transform ${isMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-8 invisible'
          }`}
      >
        <ul className="flex flex-col items-center py-4 gap-2">
          {navLinks.map((link, index) => (
            <li key={index} className="w-full text-center">
              <NavLink
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `text-gray-900 dark:text-white hover:text-amber-500 transition block py-2 w-full ${isActive ? activeClass : ""}`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          {/* Language selector */}
          <li>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded px-2 py-1 mt-2"
            >
              <option value="en">EN</option>
              <option value="ar">AR</option>
            </select>
          </li>
        </ul>
      </nav>
    </header>
  );
}
