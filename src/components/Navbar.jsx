import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="sticky top-0 z-50 bg-nav-bg backdrop-blur-md border-b border-border shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <NavLink 
                            to="/" 
                            className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity"
                        >
                            Ricardo
                        </NavLink>
                    </div>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex items-center gap-8 list-none">
                        <li>
                            <NavLink 
                                to="/" 
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-primary'}`
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/services" 
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-primary'}`
                                }
                            >
                                Services
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/blog" 
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-primary'}`
                                }
                            >
                                Blog
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/contact" 
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-primary'}`
                                }
                            >
                                Contact
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/team" 
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-primary'}`
                                }
                            >
                                Team
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/profile" 
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `font-medium transition-colors ${isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-primary'}`
                                }
                            >
                                Profile
                            </NavLink>
                        </li>
                    </ul>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden flex items-center justify-center w-10 h-10 text-text-muted hover:text-primary transition-colors focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6h12v12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <ul className="flex flex-col px-4 py-6 space-y-4 bg-nav-bg border-t border-border list-none">
                    <li>
                        <NavLink 
                            to="/" 
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                `block py-2 px-4 font-medium transition-colors rounded-lg ${isActive ? 'text-primary font-semibold bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/services" 
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                `block py-2 px-4 font-medium transition-colors rounded-lg ${isActive ? 'text-primary font-semibold bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`
                            }
                        >
                            Services
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/blog" 
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                `block py-2 px-4 font-medium transition-colors rounded-lg ${isActive ? 'text-primary font-semibold bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`
                            }
                        >
                            Blog
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/contact" 
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                `block py-2 px-4 font-medium transition-colors rounded-lg ${isActive ? 'text-primary font-semibold bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`
                            }
                        >
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/team" 
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                `block py-2 px-4 font-medium transition-colors rounded-lg ${isActive ? 'text-primary font-semibold bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`
                            }
                        >
                            Team
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/profile" 
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                `block py-2 px-4 font-medium transition-colors rounded-lg ${isActive ? 'text-primary font-semibold bg-primary/10' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`
                            }
                        >
                            Profile
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;