'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const PricingPage = () => {
  const pricingTiers = [
    {
      color: 'blue',
      title: 'Pillar One: Foundation',
      subtitle: 'For businesses with 1–10 employees',
      price: '£350/month',
      description: 'Start strong with essential HR foundations to protect your business and support early growth.',
      features: [
        'Up to 3 hours of HR support',
        'Contract & policy templates',
        'ACAS-compliant advice',
        'Onboarding basics',
        'Email and phone support',
        'Monthly check-in'
      ],
      icon: '🟦'
    },
    {
      color: 'yellow',
      title: 'Pillar Two: Structure',
      subtitle: 'For businesses with 11–30 employees',
      price: '£750/month',
      description: 'Build structure, stay compliant, and give your managers the tools they need to lead effectively.',
      features: [
        'Up to 7 hours of HR support',
        'Tailored contracts & handbooks',
        'Disciplinary & grievance case support',
        'Recruitment & onboarding processes',
        'Line manager coaching',
        'Employee engagement guidance'
      ],
      icon: '🟨'
    },
    {
      color: 'red',
      title: 'Pillar Three: Strategy',
      subtitle: 'For businesses with 31–250 employees',
      price: 'From £1,250/month',
      description: 'A strategic HR partnership to help you scale sustainably, reduce risk, and build a high-performing culture.',
      features: [
        'Up to 12 hours of HR support (flexible packages available)',
        'Full HR compliance audit',
        'People strategy & workforce planning',
        'Culture, wellbeing & retention initiatives',
        'Employee relations & complex case management',
        'In-house or on-site support (1 day/month)',
        'Performance, development & succession planning'
      ],
      icon: '🟥'
    }
  ];

  const addOns = [
    'Additional support hours at £100/hour (discounted)',
    'HR software implementation & training - request quote',
    'Mental health & EDI workshops - request',
    'Custom HR projects (e.g. TUPE, restructures, redundancy support)'
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-[#E8F5E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Monthly <span className="text-[#3F4925]">HR Support</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you&apos;re hiring your first team member or managing a fast-growing workforce, 
            our flexible HR support scales with your business.
          </p>
        </div>
      </section>

      {/* Pricing Tiers Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">{tier.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900">{tier.title}</h3>
                <p className="text-gray-600 mb-4">{tier.subtitle}</p>
                <div className="text-3xl font-bold text-[#3F4925] mb-6">{tier.price}</div>
                
                <p className="text-gray-700 mb-6 italic">{tier.description}</p>
                
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg className="w-5 h-5 text-[#3F4925] mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <a
                  href="https://calendly.com/hannah-smallsteps-hr/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-8 py-4 bg-[#3F4925] text-white font-semibold rounded-xl hover:bg-[#2D3518] transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Choose {tier.title}
                </a>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 max-w-3xl mx-auto">
              Ideal for established SMEs needing strategic, scalable HR leadership — without hiring a full-time HR Director.
            </p>
          </div>
        </div>
      </section>

      {/* Add-Ons Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Add-Ons & Extras
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Customize your HR support with additional services tailored to your specific needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Add-Ons List */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Flexible Add-Ons</h3>
              <ul className="space-y-4">
                {addOns.map((addon, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-[#3F4925] rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{addon}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Additional Pricing */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Additional Services</h3>
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Policies</span>
                    <span className="font-semibold text-[#3F4925]">£58 per policy</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Employment Contract</span>
                    <span className="font-semibold text-[#3F4925]">£250</span>
                  </div>
                </div>
                <div className="mt-6 text-sm text-gray-500">
                  * Bundles available for policies
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3F4925]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Not Sure Which Pillar Fits Your Business?
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Let&apos;s chat — I&apos;ll help you choose the right level of support based on your team size and goals.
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

export default PricingPage; 