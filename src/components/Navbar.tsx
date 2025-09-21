import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 backdrop-blur-md">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gray-800/80 rounded-full px-8 py-3 flex justify-between items-center shadow-lg">
          <Link to="/" className="text-white hover:text-cyan-400 transition-colors">
            <span className="text-xl font-extrabold tracking-wide">AES Suite</span>
          </Link>
          
          <div className="flex items-center space-x-10">
            <Link
              to="/"
              className={`font-medium transition-all duration-300 ${
                isActive('/') 
                  ? 'text-cyan-400' 
                  : 'text-gray-300 hover:text-cyan-400'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-all duration-300 ${
                isActive('/about') 
                  ? 'text-cyan-400' 
                  : 'text-gray-300 hover:text-cyan-400'
              }`}
            >
              About
            </Link>
            <Link
              to="/tool"
              className={`font-medium transition-all duration-300 ${
                isActive('/tool') 
                  ? 'text-cyan-400' 
                  : 'text-gray-300 hover:text-cyan-400'
              }`}
            >
              Try It
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;