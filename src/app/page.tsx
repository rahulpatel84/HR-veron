'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      
      {/* Existing page content */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive HR Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From talent acquisition to culture transformation, we provide end-to-end HR services 
              that drive measurable business results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Static services */}
            {[
              {
                icon: '🌟',
                title: 'Talent Acquisition',
                description: 'Strategic recruitment consulting to help you find top talent.',
                features: [
                  'Executive Search Strategy',
                  'Recruitment Process Consulting',
                  'Employer Branding'
                ]
              },
              {
                icon: '📊',
                title: 'Performance Management',
                description: 'Align individual goals with business objectives.',
                features: [
                  'Goal Setting Framework',
                  'Feedback Process Design',
                  'Performance Reviews'
                ]
              },
              {
                icon: '⚖️',
                title: 'HR Compliance',
                description: 'Guidance on employment laws and best practices.',
                features: [
                  'Legal Compliance',
                  'Policy Development',
                  'Risk Mitigation'
                ]
              },
              {
                icon: '🚀',
                title: 'HR Strategy',
                description: 'Strategic HR leadership to drive business growth.',
                features: [
                  'Organizational Design',
                  'Culture Development',
                  'Leadership Consulting'
                ]
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-[#3F4925] rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section Component */}
      <section id="consultation" className="py-20 bg-[#3F4925]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your HR Operations?
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Let&apos;s dive deep into your unique HR challenges. As an experienced HR consultant, 
            I offer personalized guidance to help you build stronger, more effective teams.
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-white mb-2">30 min</div>
                <div className="text-green-100">Free Strategy Session</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">24h</div>
                <div className="text-green-100">Personalized Response</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">100%</div>
                <div className="text-green-100">Confidential</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <a
              href="https://calendly.com/hannah-smallsteps-hr/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-[#3F4925] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Book Your Free Consultation
            </a>
            <div className="text-green-100 text-sm">
              Direct, actionable HR insights • No sales pressure
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

