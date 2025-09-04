
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-32 bg-slate-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-extrabold text-white leading-tight">
          نحول أفكارك إلى مواقع إلكترونية مذهلة
        </h2>
        <p className="mt-6 text-xl text-slate-300 max-w-3xl mx-auto">
          أنا أبو نواف، متخصص في تصميم وتطوير مواقع الويب التي تجمع بين الجمال البصري والأداء العالي. دعنا نبني وجودك الرقمي القادم معًا.
        </p>
        <div className="mt-10">
          <a href="#portfolio" className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
            شاهد أعمالي
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
