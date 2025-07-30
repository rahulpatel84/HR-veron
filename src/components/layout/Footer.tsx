'use client';

import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white/95 backdrop-blur-sm border-t border-gray-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="w-80 h-20 mr-3 flex items-center justify-center">
                <Image 
                  src="/Small_Steps_HR_logo.png" 
                  alt="Small Steps HR Logo" 
                  width={200} 
                  height={200} 
                  className="object-contain max-w-full max-h-full"
                />
              </div>
              {/* <span className="text-xl font-bold">
                Small Steps<span className="text-[#567359]">HR</span>
              </span> */}
            </div>
            <p className="text-gray-600 leading-relaxed">
              Transforming businesses through strategic HR solutions. We help companies build 
              high-performance teams and optimize their human capital for sustainable growth.
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/in/hannah-sanford-723a07b9/" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  {/* LinkedIn Icon */}
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
             
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-3">
              <li><Link href="/services#talent-acquisition-recruitment" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Talent Acquisition & Recruitment</Link></li>
              <li><Link href="/services#performance-management-consulting" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Performance Management Consulting</Link></li>
              <li><Link href="/services#hr-compliance-legal-consulting" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">HR Compliance & Legal Consulting</Link></li>
              <li><Link href="/services#employee-benefits-compensation" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Employee Benefits & Compensation</Link></li>
              <li><Link href="/services#hr-strategy-consulting" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">HR Strategy & Consulting</Link></li>
              <li><Link href="/services#training-development" className="text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Training & Development</Link></li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Stay Connected</h3>
            <div className="space-y-4">
              <p className="text-gray-600">Ready for a consultation?</p>
              <a 
                href="https://calendly.com/hannah-smallsteps-hr/30min" 
                className="inline-block bg-[#3F4925] hover:bg-[#2D3518] text-white px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Book Consultation
              </a>
              
              <div className="mt-4 space-y-2">
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-3 text-[#3F4925]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  07519 150607
                </div>
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-3 text-[#3F4925]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hannah@smallsteps-hr.co.uk
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            © {currentYear} Small Steps HR. All rights reserved.
          </p>
          <div className="mt-4 space-x-4">
            <Link href="/privacy" className="text-sm text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Terms of Service</Link>
            <Link href="/contact" className="text-sm text-gray-600 hover:text-[#3F4925] transition-colors duration-200">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 