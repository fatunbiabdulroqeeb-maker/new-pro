import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-bg text-text">
            <Navbar />

            {/* Main Content */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-fadeIn">
                <Outlet />
            </main>

            {/* Footer - Fully Responsive */}
            <footer className="mt-auto py-10 md:py-12 bg-card-bg/50 border-t border-border text-text-muted">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Footer Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-10">
                        {/* Column 1 - Brand */}
                        <div>
                            <h4 className="font-bold text-text text-lg mb-3">My Love</h4>
                            <p className="text-sm leading-relaxed max-w-xs">
                                Creating beautiful digital experiences
                            </p>
                        </div>

                        {/* Column 2 - Quick Links */}
                        <div>
                            <h4 className="font-bold text-text text-lg mb-4">Quick Links</h4>
                            <ul className="space-y-2.5 text-sm">
                                <li>
                                    <a href="/" className="hover:text-primary transition-colors duration-200">
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <a href="/services" className="hover:text-primary transition-colors duration-200">
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a href="/blog" className="hover:text-primary transition-colors duration-200">
                                        Blog
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3 - Connect */}
                        <div>
                            <h4 className="font-bold text-text text-lg mb-4">Connect</h4>
                            <ul className="space-y-2.5 text-sm">
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors duration-200">
                                        Twitter
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors duration-200">
                                        GitHub
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors duration-200">
                                        LinkedIn
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="pt-8 border-t border-border text-center text-xs md:text-sm">
                        <p>
                            &copy; {new Date().getFullYear()} My Love Project. 
                            All rights reserved. Built with ❤️ using React + Tailwind CSS.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;