
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-white">هل لديك فكرة مشروع؟</h2>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
          لنتحدث عن كيفية تحويل فكرتك إلى حقيقة. أنا متاح لمناقشة المشاريع الجديدة والاستشارات.
        </p>
        <div className="mt-10">
          <a href="mailto:contact@abunawaf.dev" className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 px-8 rounded-full text-xl transition duration-300 inline-block transform hover:scale-105">
            contact@abunawaf.dev
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
