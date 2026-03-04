import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-bg text-text">
            <Navbar />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-12 animate-fadeIn">
                <Outlet />
            </main>
            <footer className="py-12 text-center border-t border-border text-text-muted bg-card-bg/50">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div>
                            <h4 className="font-bold text-text mb-3">My Love</h4>
                            <p className="text-sm">Creating beautiful digital experiences</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-text mb-3">Quick Links</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="/" className="hover:text-primary transition">Home</a></li>
                                <li><a href="/services" className="hover:text-primary transition">Services</a></li>
                                <li><a href="/blog" className="hover:text-primary transition">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-text mb-3">Connect</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-primary transition">Twitter</a></li>
                                <li><a href="#" className="hover:text-primary transition">GitHub</a></li>
                                <li><a href="#" className="hover:text-primary transition">LinkedIn</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-border pt-8">
                        <p>&copy; {new Date().getFullYear()} My Love Project. All rights reserved. Built with React + Tailwind CSS.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
