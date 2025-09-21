import React from 'react';
import { Link } from 'react-router-dom';
import backgroundImage from '../assets/background.png'; 

const HomePage: React.FC = () => {
  return (
    <div 
  className="min-h-screen flex flex-col relative bg-cover bg-center"
  style={{ backgroundImage: `url(${backgroundImage})` }}
>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute top-3/4 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      <nav className="flex justify-between items-center px-16 py-10 z-10">
        <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" fill="white" fillOpacity="0.2"/>
            <path d="M12 12C12.5523 12 13 11.5523 13 11C13 10.4477 12.5523 10 12 10C11.4477 10 11 10.4477 11 11C11 11.5523 11.4477 12 12 12Z" fill="white"/>
            <path d="M12 17C12.5523 17 13 16.5523 13 16C13 15.4477 12.5523 15 12 15C11.4477 15 11 15.4477 11 16C11 16.5523 11.4477 17 12 17Z" fill="white"/>
            <path d="M17 12C17.5523 12 18 11.5523 18 11C18 10.4477 17.5523 10 17 10C16.4477 10 16 10.4477 16 11C16 11.5523 16.4477 12 17 12Z" fill="white"/>
            <path d="M7 12C7.55228 12 8 11.5523 8 11C8 10.4477 7.55228 10 7 10C6.44772 10 6 10.4477 6 11C6 11.5523 6.44772 12 7 12Z" fill="white"/>
          </svg>
        </div>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 z-10">
        <div className="max-w-4xl">
          <p className="text-white text-lg font-bold uppercase tracking-widest mb-4 drop-shadow-lg">
              Rakshanda Patil | TDCA041A
          </p>

          <h1 className="text-6xl md:text-8xl font-light text-white mb-8">
            <span className="font-medium">Advanced Encryption Standard</span>
          </h1>
          <div className="mt-12">
            <Link
              to="/about"
              className="inline-flex items-center px-10 py-3 border border-gray-400 text-gray-200 font-medium rounded-sm hover:bg-white hover:text-black transition-all duration-300 group"
            >
              EXPLORE
            </Link>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end px-16 py-10 z-10">
        <div className="text-left text-white flex items-center space-x-4">
          <span className="text-lg font-bold">01</span>
          <div className="w-16 h-px bg-gray-400 opacity-60"></div>
          <span className="text-sm text-gray-400">03</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;