import React from 'react';

const About = () => {
    return (
        <div className="animate-fadeIn max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
            <section className="max-w-2xl mx-auto">
                {/* Heading */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-primary text-balance leading-tight">
                    About This Project
                </h2>

                {/* Description */}
                <p className="text-base sm:text-lg text-text-muted mb-12 leading-relaxed text-balance">
                    This application is a demonstration of modern React development techniques, 
                    focusing on clean architecture, elegant design, and smooth user experience. 
                    Powered by Tailwind CSS for rapid and scalable styling.
                </p>

                {/* Stats Grid - Fully Responsive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {/* Card 1 */}
                    <div className="p-6 sm:p-8 bg-card-bg border border-border rounded-2xl text-center hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                        <span className="block text-4xl sm:text-5xl font-bold text-primary mb-3">100%</span>
                        <span className="text-text-muted text-sm uppercase tracking-widest font-medium">
                            Responsive Design
                        </span>
                    </div>

                    {/* Card 2 */}
                    <div className="p-6 sm:p-8 bg-card-bg border border-border rounded-2xl text-center hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                        <span className="block text-4xl sm:text-5xl font-bold text-primary mb-3">React 19</span>
                        <span className="text-text-muted text-sm uppercase tracking-widest font-medium">
                            Framework
                        </span>
                    </div>

                    {/* Card 3 */}
                    <div className="p-6 sm:p-8 bg-card-bg border border-border rounded-2xl text-center hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                        <span className="block text-4xl sm:text-5xl font-bold text-primary mb-3">Vite</span>
                        <span className="text-text-muted text-sm uppercase tracking-widest font-medium">
                            Build Tool
                        </span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;