'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useEffect } from 'react';

// Services data with detailed information
const services = [
  {
    id: 1,
    title: "Talent Acquisition & Recruitment",
    description: "Strategic recruitment consulting to help you find and attract top talent for your organization. We provide guidance and support throughout your hiring process.",
    features: [
      "Executive Search Strategy & Guidance",
      "Recruitment Process Consulting", 
      "Employer Branding Strategy",
      "Interview Process Design & Training",
      "Candidate Assessment Guidance",
      "Hiring Best Practices & Compliance"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    illustration: (
      <div className="relative w-full h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-500/20"></div>
        <div className="relative z-10 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="text-xs sm:text-sm font-medium text-gray-700">Recruitment Strategy</div>
        </div>
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
          </svg>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "Performance Management Consulting",
    description: "Strategic performance management consulting that aligns individual goals with business objectives. Transform your team's productivity and engagement through proven methodologies.",
    features: [
      "Goal Setting & OKR Framework Design",
      "360-Degree Feedback Process Design",
      "Performance Review Process Consulting",
      "Employee Development Planning",
      "Recognition & Reward Strategy",
      "Performance Improvement Consulting"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    illustration: (
      <div className="relative w-full h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-500/20"></div>
        <div className="relative z-10">
          <div className="flex items-end space-x-1 sm:space-x-2 mb-3 sm:mb-4">
            <div className="w-6 h-12 sm:w-8 sm:h-16 bg-gradient-to-t from-green-500 to-green-400 rounded"></div>
            <div className="w-6 h-18 sm:w-8 sm:h-24 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded"></div>
            <div className="w-6 h-15 sm:w-8 sm:h-20 bg-gradient-to-t from-green-500 to-green-400 rounded"></div>
            <div className="w-6 h-21 sm:w-8 sm:h-28 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded"></div>
          </div>
          <div className="text-xs sm:text-sm font-medium text-gray-700 text-center">Performance Strategy</div>
        </div>
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "HR Compliance & Legal Consulting",
    description: "Strategic guidance on employment laws and compliance best practices. We help you develop frameworks to minimize legal risks and maintain proper HR practices.",
    features: [
      "Employment Law Compliance Guidance",
      "Policy Development Strategy & Templates",
      "Workplace Safety Protocol Design",
      "Documentation Framework Development",
      "Investigation Process Design & Training",
      "Compliance Audit Preparation & Strategy"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    illustration: (
      <div className="relative w-full h-64 bg-gradient-to-br from-purple-50 to-violet-100 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-violet-500/20"></div>
        <div className="relative z-10 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className="text-sm font-medium text-gray-700">Compliance Strategy</div>
        </div>
        <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/80 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Employee Benefits & Compensation",
    description: "Strategic consulting to design competitive benefits packages that attract and retain top talent while managing costs effectively.",
    features: [
      "Benefits Package Strategy & Design",
      "Compensation Benchmarking & Analysis",
      "Benefits Program Consulting",
      "Total Rewards Strategy Development",
      "Compensation Structure Design",
      "Benefits Communication Strategy"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    illustration: (
      <div className="relative w-full h-64 bg-gradient-to-br from-yellow-50 to-orange-100 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-500/20"></div>
        <div className="relative z-10">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="w-16 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">401K</span>
            </div>
            <div className="w-16 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">Health</span>
            </div>
            <div className="w-16 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">PTO</span>
            </div>
            <div className="w-16 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">Bonus</span>
            </div>
          </div>
          <div className="text-sm font-medium text-gray-700 text-center">Benefits Strategy</div>
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: "HR Strategy & Consulting",
    description: "Strategic HR leadership to align your people strategy with business goals. Transform your HR function into a competitive advantage through expert guidance.",
    features: [
      "HR Strategic Planning",
      "Organizational Design & Structure",
      "Culture Development Strategy",
      "Change Management Consulting",
      "HR Process Optimization",
      "Leadership Development Strategy"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    illustration: (
      <div className="relative w-full h-64 bg-gradient-to-br from-teal-50 to-cyan-100 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-400/20 to-cyan-500/20"></div>
        <div className="relative z-10 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="text-sm font-medium text-gray-700">Strategic Innovation</div>
        </div>
        <div className="absolute top-4 right-4 w-8 h-8 bg-white/80 rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/80 rounded-full"></div>
      </div>
    )
  },
  {
    id: 6,
    title: "Training & Development",
    description: "Strategic training and development consulting to build your workforce capabilities and organizational strength for sustainable growth.",
    features: [
      "Leadership Development Strategy",
      "Training Program Design",
      "Onboarding Process Design",
      "Mentoring Program Development",
      "Learning & Development Strategy",
      "Career Development Planning"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    illustration: (
      <div className="relative w-full h-64 bg-gradient-to-br from-rose-50 to-pink-100 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-400/20 to-pink-500/20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-16 bg-gradient-to-t from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="w-12 h-20 bg-gradient-to-t from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="w-12 h-14 bg-gradient-to-t from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
          </div>
          <div className="text-sm font-medium text-gray-700 text-center">Learning Strategy</div>
        </div>
      </div>
    )
  }
];

const ServicesPage = () => {
  useEffect(() => {
    // Scroll offset function
    const handleAnchorScroll = (e: HashChangeEvent) => {
      if (window.location.hash) {
        e.preventDefault();
        const id = window.location.hash.replace('#', '');
        const element = document.getElementById(id);
        
        if (element) {
          // Scroll to element with an offset to show the title
          const offset = 100; // Adjust this value to control how far down the page scrolls
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
          });
        }
      }
    };

    // Add event listener
    window.addEventListener('hashchange', handleAnchorScroll);

    // Check for initial hash on page load
    if (window.location.hash) {
      handleAnchorScroll(new HashChangeEvent('hashchange'));
    }

    // Cleanup
    return () => {
      window.removeEventListener('hashchange', handleAnchorScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-[#E8F5E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="text-[#3F4925]">HR Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert HR consulting services designed to support your business growth at every stage. 
            From startup to scale-up, we provide strategic guidance and hands-on support.
          </p>
        </div>
      </section>

      {/* Services Section with Zig-Zag Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              id={service.title.toLowerCase().replace(/[&]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}
              className={`mb-16 lg:mb-32 last:mb-0 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} flex flex-col lg:flex-row items-center gap-8 lg:gap-16 scroll-mt-24`}
            >
              {/* Mobile: Illustration First */}
              <div className="w-full lg:flex-1 block lg:hidden mb-8">
                <div className="relative max-w-lg mx-auto px-4 sm:px-6">
                  <div className="transform scale-110 mx-4 sm:mx-6">
                    {service.illustration}
                  </div>
                  
                  {/* Floating Elements - smaller on mobile */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#3F4925] to-[#567359] rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* Content Side */}
              <div className="flex-1 space-y-6 lg:space-y-8">
                <div className="space-y-4 lg:space-y-6">
                  {/* Service Icon & Title */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                    <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-[#3F4925] to-[#567359] rounded-2xl flex items-center justify-center text-white flex-shrink-0">
                      {service.icon}
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                      {service.title}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                    {service.features.map((feature, featureIndex) => (
                      <div 
                        key={featureIndex}
                        className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-[#E8F5E8] transition-colors duration-300"
                      >
                        <div className="w-2 h-2 bg-[#3F4925] rounded-full flex-shrink-0"></div>
                        <span className="text-sm lg:text-base text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2 lg:pt-4">
                    <a
                      href="https://calendly.com/hannah-smallsteps-hr/30min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-5 lg:px-6 py-3 bg-[#3F4925] text-white font-semibold rounded-xl hover:bg-[#2D3518] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm lg:text-base"
                    >
                      Book Consultation
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Desktop: Illustration Side */}
              <div className="flex-1 hidden lg:block">
                <div className="relative">
                  {service.illustration}
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-[#3F4925] to-[#567359] rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-[#3F4925] to-[#2D3518] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your HR?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let&apos;s dive deep into your unique HR challenges. As an experienced HR consultant, 
            I offer personalized guidance to help you build stronger, more effective teams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/hannah-smallsteps-hr/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-[#3F4925] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg text-center"
            >
              Schedule HR Consultation
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage; 