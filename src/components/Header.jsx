"use client";

import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

// Navigation links array for easy management
const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/tours', label: 'Tours' },
    { href: '/contact', label: 'Contact' },
];

function Header() {
    const { theme, toggle } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${
            theme === "dark" 
                ? "bg-gray-900/95 border-gray-800 backdrop-blur-md" 
                : "bg-white/95 border-gray-200 backdrop-blur-md"
        }`}>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo Section */}
                    <div className="flex-shrink-0">
                        <Link 
                            href="/" 
                            className={`text-2xl font-bold transition-all duration-300 hover:scale-105 ${
                                theme === "dark" 
                                    ? "text-blue-400 hover:text-blue-300" 
                                    : "text-blue-600 hover:text-blue-500"
                            }`}
                        >
                            Serendipity
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {/* Navigation Links */}
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className={`font-medium transition-all duration-300 hover:scale-105 ${
                                    theme === "dark"
                                        ? "text-gray-300 hover:text-blue-400"
                                        : "text-gray-700 hover:text-blue-600"
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Visual separator */}
                        <div className={`w-px h-6 ${
                            theme === "dark" ? "bg-gray-700" : "bg-gray-300"
                        }`}></div>
                        
                        {/* Actions Section */}
                        <div className="flex items-center space-x-4">
                            <Link 
                                href="/login" 
                                className={`font-medium transition-all duration-300 hover:scale-105 ${
                                    theme === "dark"
                                        ? "text-gray-300 hover:text-blue-400"
                                        : "text-gray-700 hover:text-blue-600"
                                }`}
                            >
                                Login
                            </Link>
                            
                            {/* Theme Toggle Button */}
                            <button
                                onClick={toggle}
                                aria-label="Toggle theme"
                                className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                                    theme === "dark"
                                        ? "text-yellow-400 hover:bg-gray-800 hover:text-yellow-300"
                                        : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                                }`}
                            >
                                {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Open main menu"
                            className={`p-2 rounded-md transition-all duration-300 hover:scale-110 ${
                                theme === "dark"
                                    ? "text-gray-300 hover:bg-gray-800 hover:text-blue-400"
                                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                            }`}
                        >
                            {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className={`md:hidden border-b transition-all duration-300 ${
                    theme === "dark" ? "border-gray-800 bg-gray-900/95" : "border-gray-200 bg-white/95"
                }`}>
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:scale-105 ${
                                    theme === "dark"
                                        ? "text-gray-300 hover:bg-gray-800 hover:text-blue-400"
                                        : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        
                        <div className={`border-t pt-4 mt-2 px-3 ${
                            theme === "dark" ? "border-gray-700" : "border-gray-300"
                        }`}>
                            <Link 
                                href="/login" 
                                onClick={() => setIsMenuOpen(false)} 
                                className={`block w-full text-left py-2 rounded-md text-base font-medium transition-all duration-300 hover:scale-105 ${
                                    theme === "dark"
                                        ? "text-gray-300 hover:bg-gray-800 hover:text-blue-400"
                                        : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                                }`}
                            >
                                Login
                            </Link>
                            
                            <div className="flex justify-between items-center mt-4">
                                <span className={`text-base font-medium ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                                }`}>
                                    Switch Theme
                                </span>
                                <button
                                    onClick={toggle}
                                    aria-label="Toggle theme"
                                    className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                                        theme === "dark"
                                            ? "text-yellow-400 hover:bg-gray-800 hover:text-yellow-300"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                                    }`}
                                >
                                    {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;