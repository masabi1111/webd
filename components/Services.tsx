
import React from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-teal-500/20 transition-all duration-300 transform hover:-translate-y-2">
    <div className="flex justify-center mb-4">{service.icon}</div>
    <h3 className="text-2xl font-bold text-white text-center mb-3">{service.title}</h3>
    <p className="text-slate-400 text-center">{service.description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-white">خدماتنا</h2>
          <p className="mt-4 text-lg text-slate-400">نقدم حلولاً متكاملة لتحقيق أهدافك الرقمية</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
