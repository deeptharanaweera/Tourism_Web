"use client";

import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

// Re-using links from the header is a good practice for consistency
const navLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/tours', label: 'Tours' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
];

const socialLinks = [
    { href: 'https://facebook.com', icon: FaFacebook, label: 'Facebook', className: 'text-blue-500' },
    { href: 'https://twitter.com', icon: FaTwitter, label: 'Twitter', className: 'text-blue-400' },
    { href: 'https://instagram.com', icon: FaInstagram, label: 'Instagram', className: 'text-pink-600' },
    { href: 'https://linkedin.com', icon: FaLinkedin, label: 'LinkedIn', className: 'text-blue-800' },
];

function Footer() {
  const { theme } = useTheme();

  return (
    <footer className={`border-t transition-all duration-300 w-full ${
        theme === "dark" ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-gray-50"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Company Info Section */}
          <div className="space-y-4">
            <Link 
                href="/" 
                className={`text-2xl font-bold transition-all duration-300 hover:scale-105 ${
                    theme === "dark" ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-500"
                }`}
            >
              Serendipity
            </Link>
            <p className={`transition-colors duration-300 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}>
              Discover unforgettable journeys and explore the world's wonders with us. Your next adventure starts here.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className={`text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                theme === "dark" ? "text-gray-200" : "text-gray-900"
            }`}>
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                      href={link.href} 
                      className={`text-base transition-all duration-300 hover:scale-105 ${
                          theme === "dark" 
                              ? "text-gray-300 hover:text-blue-400" 
                              : "text-gray-600 hover:text-blue-600"
                      }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className={`text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                theme === "dark" ? "text-gray-200" : "text-gray-900"
            }`}>
              Get in Touch
            </h3>
            <ul className={`mt-4 space-y-2 text-base transition-colors duration-300 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}>
                <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span>123 Travel Lane, Colombo, Sri Lanka</span>
                </li>
                <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span>Email: contact@serendipity.com</span>
                </li>
                <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    <span>Phone: +94 11 234 5678</span>
                </li>
            </ul>
          </div>

        </div>

        {/* Sub-Footer */}
        <div className={`mt-12 border-t pt-8 flex flex-col sm:flex-row items-center justify-between transition-all duration-300 ${
            theme === "dark" ? "border-gray-800" : "border-gray-200"
        }`}>
          <p className={`text-sm transition-colors duration-300 ${
              theme === "dark" ? "text-gray-400" : "text-gray-500"
          }`}>
            © {new Date().getFullYear()} Deeptha Ranaweera. All rights reserved.
          </p>
          
          <div className="flex space-x-6 mt-4 sm:mt-0">
            {socialLinks.map((social) => (
              <a 
                  key={social.label} 
                  href={social.href} 
                  className={`${social.className} transition-all duration-300 hover:scale-110 hover:opacity-80`}
                  target="_blank"
                  rel="noopener noreferrer"
              >
                <span className="sr-only">{social.label}</span>
                <social.icon className="h-6 w-6" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;