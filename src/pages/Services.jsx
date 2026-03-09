import React from 'react';
import { useAppData } from '../components/DataStore';

function Services() {
  const { appData } = useAppData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      {/* Header */}
      <div className="mb-10 md:mb-16 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 tracking-tight">
          Our Services
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto">
          Professional solutions for all your digital needs
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {appData.services.map((service) => (
          <div
            key={service.id}
            className="group bg-card-bg rounded-2xl p-6 md:p-8 border border-border hover:border-primary/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
          >
            <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-primary/90 transition-colors">
              {service.name}
            </h3>
            
            <p className="text-text-muted text-[15px] leading-relaxed mb-8 flex-1">
              {service.description}
            </p>

            <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/60">
              <span className="text-3xl font-bold text-primary tracking-tighter">
                {service.price}
              </span>
              <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Why Choose Us Section */}
      <div className="mt-16 md:mt-24 p-6 sm:p-8 md:p-10 bg-card-bg rounded-3xl border border-border">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h2 className="text-3xl font-bold mb-3">Why Choose Us?</h2>
          <p className="text-text-muted">We deliver more than just services — we deliver results</p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-sm md:text-base">
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl leading-none mt-0.5">✓</span>
            <span className="text-text-muted">Experienced team with proven track record</span>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl leading-none mt-0.5">✓</span>
            <span className="text-text-muted">Custom solutions tailored to your needs</span>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl leading-none mt-0.5">✓</span>
            <span className="text-text-muted">24/7 support and maintenance</span>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl leading-none mt-0.5">✓</span>
            <span className="text-text-muted">Competitive pricing with no hidden costs</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Services;