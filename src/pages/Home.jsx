import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fadeIn">
  
      <header className="py-20 text-center mb-12">
        <h1 className="text-6xl font-bold mb-4 text-gradient">Welcome to Ricardo</h1>
        <p className="text-xl text-text-muted mb-8 max-w-3xl mx-auto">A beautiful exploration of modern web design with React Router and Tailwind CSS. Experience the future of web development.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/services" className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg transition-all hover:shadow-glow shadow-lg hover:-translate-y-1">
            Get Started
          </Link>
          <Link to="/blog" className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-lg transition-all">
            Read more
          </Link>
        </div>
      </header>

      
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 bg-card-bg border border-border rounded-xl hover-lift hover:border-primary hover:shadow-glow">
            <div className="w-12 h-12 bg-primary rounded-lg mb-4 flex items-center justify-center">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Fast & Reliable</h3>
            <p className="text-text-muted">Built with Vite and React for ultimate performance and seamless mobile experience.</p>
          </div>
          <div className="p-8 bg-card-bg border border-border rounded-xl hover-lift hover:border-primary hover:shadow-glow">
            <div className="w-12 h-12 bg-secondary rounded-lg mb-4 flex items-center justify-center">
              <span className="text-xl">🎨</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Beautiful Design</h3>
            <p className="text-text-muted">Crafted with attention to detail, premium aesthetics, and modern glassmorphism effects.</p>
          </div>
          <div className="p-8 bg-card-bg border border-border rounded-xl hover-lift hover:border-primary hover:shadow-glow">
            <div className="w-12 h-12 bg-accent rounded-lg mb-4 flex items-center justify-center">
              <span className="text-xl">🔗</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Seamless Navigation</h3>
            <p className="text-text-muted">Expertly handled by React Router DOM for a fluid, single-page experience.</p>
          </div>
        </div>
      </section>

      
      <section className="mb-16 p-8 bg-card-bg border border-border rounded-xl">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-4xl font-bold text-primary mb-2">1000+</p>
            <p className="text-text-muted">Happy Users</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-secondary mb-2">50+</p>
            <p className="text-text-muted">Projects Completed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-accent mb-2">99%</p>
            <p className="text-text-muted">Client Satisfaction</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">24/7</p>
            <p className="text-text-muted">Support Available</p>
          </div>
        </div>
      </section>

      <section className="p-12 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Ideas?</h2>
        <p className="text-text-muted mb-6 max-w-2xl mx-auto">Join hundreds of satisfied clients who have already transformed their digital presence with our innovative solutions.</p>
        <Link to="/contact" className="inline-block px-8 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg transition-all hover:shadow-glow shadow-lg">
          Start Your Journey
        </Link>
      </section>
    </div>
  );
};

export default Home;
