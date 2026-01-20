
import React from 'react';
import { CONTACT_NUMBERS } from '../constants';

const Header: React.FC = () => {
  return (
    <nav className="bg-blue-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center font-bold text-blue-900 text-xl border-2 border-white">M</div>
            <span className="text-xl font-bold tracking-wider brand-font">MORYA <span className="text-yellow-500 text-sm block -mt-1 font-sans">SELF DRIVE CAR</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-yellow-400 transition-colors">Home</a>
            <a href="#fleet" className="hover:text-yellow-400 transition-colors">Fleet</a>
            <a href="#contact" className="hover:text-yellow-400 transition-colors">Contact</a>
          </div>
          <div className="flex flex-col items-end text-xs sm:text-sm">
            <span className="text-yellow-500 font-semibold">Call Now</span>
            <span>{CONTACT_NUMBERS[0]}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;