import React from 'react';
import { useAppData } from '../components/DataStore';

function Services() {
  const { appData } = useAppData();

  return (
    <div className="py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gradient mb-4">Our Services</h1>
        <p className="text-lg text-text-muted">Professional solution for all your digital needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {appData.services.map(service => (
          <div key={service.id} className="bg-card-bg rounded-lg p-6 border border-border hover:border-primary transition-colors">
            <h3 className="text-xl font-bold mb-2 text-primary">{service.name}</h3>
            <p className="text-text-muted mb-4">{service.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">{service.price}</span>
              <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg transition-colors">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-card-bg rounded-lg border border-border">
        <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
        <ul className="space-y-3 text-text-muted">
          <li className="flex items-start gap-3">
            <span className="text-primary font-bold">✓</span>
            <span>Experienced team with proven track record</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary font-bold">✓</span>
            <span>Custom solutions tailored to your needs</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary font-bold">✓</span>
            <span>24/7 support and maintenance</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary font-bold">✓</span>
            <span>Competitive pricing with no hidden costs</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Services;
