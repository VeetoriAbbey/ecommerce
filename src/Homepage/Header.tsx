import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearchengin } from '@fortawesome/free-brands-svg-icons';

const Header: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white/30 shadow-sm'}`}>

            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                {/* Left navigation */}
                <nav>
                    <ul className="hidden md:flex gap-6 text-sm">
                        <li>
                            <a href="#" className="text-red-500 font-semibold">Home</a>
                        </li>
                        <li>
                            <a href="#">Shop All</a>
                        </li>
                        <li>
                            <a href="#">Blog</a>
                        </li>
                    </ul>
                </nav>

                {/* Logo */}
                <div className="flex flex-col items-center">
                    <img
                        src="/assets/logo.png"
                        alt="MOCOM Logo"
                        className="h-10 w-auto"
                    />

                </div>

                {/* Right side: About + Search */}
                <div className="flex items-center gap-4">
                    <nav>
                        <ul className="hidden md:flex gap-4 text-sm">
                            <li>
                                <a href="#">About Us</a>
                            </li>
                        </ul>
                    </nav>
                    <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                        <input
                            type="text"
                            placeholder="Search Product"
                            className="bg-transparent text-sm outline-none w-24 sm:w-32 md:w-auto"
                            aria-label="Search products"
                        />
                        <FontAwesomeIcon icon={faSearchengin} className="text-gray-600" />
                    </div>

                    {/* Hamburger Button */}
                    <button
                        className="md:hidden flex items-center justify-center p-2 text-gray-700 hover:text-gray-900 focus:outline-none"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`md:hidden px-6 pb-4 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0 overflow-hidden py-0'}`}>
                <nav>
                    <ul className="flex flex-col gap-4 text-sm mt-4">
                        <li><a href="#" className="text-red-500 font-semibold block">Home</a></li>
                        <li><a href="#" className="block">Shop All</a></li>
                        <li><a href="#" className="block">Blog</a></li>
                        <li><a href="#" className="block">About Us</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;