'use client';

import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-[#E8F5E8] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#3F4925]/20">
              <svg className="w-4 h-4 text-[#3F4925] mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium text-[#3F4925]">Your Trusted HR Partner</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Empowering
                <span className="block">
                  <span className="gradient-text">Small to Medium</span>
                </span>
                <span className="block">Businesses</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Flexible, cost-effective HR solutions for startups and scaling companies—from day-to-day operations to strategic planning—without hefty monthly commitments.
              </p>
            </div>

            {/* Value Props */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-[#3F4925] rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Flexible Solutions</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-[#3F4925] rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Cost-Effective</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-[#3F4925] rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">No Monthly Commitments</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-[#3F4925] rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Expert Guidance</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#consultation"
                className="bg-[#3F4925] hover:bg-[#2D3518] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-center"
              >
                Get Started Today
              </Link>
              <Link
                href="#about"
                className="border-2 border-[#3F4925] text-[#3F4925] hover:bg-[#3F4925] hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 text-center"
              >
                Learn More
              </Link>
            </div>

            {/* Social Proof */}
            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Supporting businesses like yours:</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-lg font-bold text-gray-400">Startups</div>
                <div className="text-lg font-bold text-gray-400">Scale-ups</div>
                <div className="text-lg font-bold text-gray-400">SMBs</div>
                <div className="text-lg font-bold text-gray-400">Growing Teams</div>
              </div>
            </div>
          </div>

          {/* Hero Image/Illustration */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="space-y-6">
                {/* Mock Dashboard */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Small Steps HR</h3>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded p-3">
                      <div className="text-2xl font-bold text-[#3F4925]">24/7</div>
                      <div className="text-xs text-gray-600">Support Available</div>
                    </div>
                    <div className="bg-white rounded p-3">
                      <div className="text-2xl font-bold text-[#3F4925]">100%</div>
                      <div className="text-xs text-gray-600">Compliance Focus</div>
                    </div>
                  </div>
                </div>
                
                {/* Mock Features */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-[#E8F5E8] rounded-lg">
                    <div className="w-2 h-2 bg-[#3F4925] rounded-full"></div>
                    <span className="text-sm font-medium text-[#3F4925]">Employee Lifecycle Support</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-[#E8F5E8] rounded-lg">
                    <div className="w-2 h-2 bg-[#3F4925] rounded-full"></div>
                    <span className="text-sm font-medium text-[#3F4925]">Strategic Planning</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-[#E8F5E8] rounded-lg">
                    <div className="w-2 h-2 bg-[#3F4925] rounded-full"></div>
                    <span className="text-sm font-medium text-[#3F4925]">Growth-Focused Solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 