
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 bg-slate-900 bg-opacity-80 backdrop-blur-sm z-50 shadow-md shadow-slate-900/50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">أبو نواف</h1>
        <a href="#contact" className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-full transition duration-300">
          تواصل معنا
        </a>
      </div>
    </header>
  );
};

export default Header;
