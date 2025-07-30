'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="bg-white backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="w-40 h-16 mr-3 flex items-center justify-center">
                <Image
                  src="/Small_Steps_HR_logo.png"
                  alt="Small Steps HR Logo"
                  width={150}
                  height={150}
                  className="object-contain max-w-full max-h-full"
                />
              </div>
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-md font-medium text-gray-900 
                  transition-all duration-300 
                  hover:text-[#3F4925] 
                  hover:scale-105 
                  hover:underline 
                  hover:underline-offset-4 
                  hover:decoration-2 
                  hover:decoration-[#3F4925]"
              >
                {item.label}
              </Link>
            ))}

            {/* Book Consultation Button */}
            <Link
              href="https://calendly.com/hannah-smallsteps-hr/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#3F4925] text-white text-lg font-semibold rounded-lg 
                transition-all duration-300 
                hover:bg-[#2D3518] 
                hover:shadow-lg 
                hover:scale-105 
                transform"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-[#3F4925] focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-900 hover:bg-[#3F4925] hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="https://calendly.com/hannah-smallsteps-hr/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-[#3F4925] text-white px-3 py-2 rounded-md text-base font-semibold"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 