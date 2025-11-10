import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">$</span>
            </div>
            <span className="text-2xl font-bold text-gray-800 dark:text-gray-100">StockPredict</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/" className={({isActive})=>`font-medium ${isActive? 'text-blue-600 dark:text-blue-400':'text-gray-700 dark:text-gray-200 hover:text-blue-600'}`}>Home</NavLink>
            <NavLink to="/calculator" className={({isActive})=>`font-medium ${isActive? 'text-blue-600 dark:text-blue-400':'text-gray-700 dark:text-gray-200 hover:text-blue-600'}`}>Calculator</NavLink>
            <NavLink to="/watchlist" className={({isActive})=>`font-medium ${isActive? 'text-blue-600 dark:text-blue-400':'text-gray-700 dark:text-gray-200 hover:text-blue-600'}`}>Watchlist</NavLink>
            <NavLink to="/portfolio" className={({isActive})=>`font-medium ${isActive? 'text-blue-600 dark:text-blue-400':'text-gray-700 dark:text-gray-200 hover:text-blue-600'}`}>Portfolio</NavLink>
            <NavLink to="/profit-loss" className={({isActive})=>`font-medium ${isActive? 'text-blue-600 dark:text-blue-400':'text-gray-700 dark:text-gray-200 hover:text-blue-600'}`}>History</NavLink>
            <NavLink to="/about" className={({isActive})=>`font-medium ${isActive? 'text-blue-600 dark:text-blue-400':'text-gray-700 dark:text-gray-200 hover:text-blue-600'}`}>About</NavLink>
          </nav>

          <div className="flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              title="Toggle Theme"
              className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>

            <div className="relative" onMouseEnter={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}>
              <button className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span className="text-sm text-gray-700 dark:text-gray-200">{user?.name}</span>
                <span className="text-gray-500">▾</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
