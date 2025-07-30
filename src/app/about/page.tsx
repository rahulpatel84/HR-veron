import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Hannah - Small Steps HR Consultant',
  description: 'Meet Hannah, a strategic HR consultant dedicated to helping small and medium-sized businesses transform their human capital and achieve sustainable growth.',
  openGraph: {
    title: 'About Hannah - Small Steps HR',
    description: 'Strategic HR consultant helping businesses grow through people-focused solutions',
    type: 'profile',
    url: 'https://smallsteps-hr.co.uk/about'
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk/about'
  },
  robots: {
    index: true,
    follow: true
  }
};

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-[#E8F5E8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-[#3F4925]/10 rounded-full text-[#3F4925] text-sm font-medium mx-auto">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            About Hannah
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6 mb-4">
            Hannah: Your Strategic HR Partner
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3F4925] to-[#567359] rounded-full mx-auto"></div>

          <div className="space-y-6 text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
            <p>
              With over <span className="font-semibold text-[#3F4925]">8+ years</span> of experience in HR consulting,
              I&apos;ve dedicated my career to helping businesses transform their most valuable asset: their people.
            </p>

            <p>
              My approach is simple yet powerful. I believe that strategic HR isn&apos;t just about policies and procedures 
              — it&apos;s about creating environments where people and businesses can thrive together.
            </p>

            <p>
              From startups to established SMEs, I&apos;ve worked across diverse industries, bringing a fresh, 
              pragmatic perspective to HR challenges. My mission is to make HR accessible, strategic, and 
              genuinely impactful for growing businesses.
            </p>

            <p className="text-[#3F4925] font-medium">
              Let&apos;s take your business&apos;s human potential to the next level — one small step at a time.
            </p>
          </div>

          {/* Quick Stats */}
          {/* <div className="grid grid-cols-3 gap-6 pt-8 max-w-3xl mx-auto">
            <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-[#3F4925]/10">
              <div className="text-2xl font-bold text-[#3F4925]">500+</div>
              <div className="text-sm text-gray-600">Clients Served</div>
            </div>
            <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-[#3F4925]/10">
              <div className="text-2xl font-bold text-[#3F4925]">8+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-[#3F4925]/10">
              <div className="text-2xl font-bold text-[#3F4925]">5</div>
              <div className="text-sm text-gray-600">Industries Served</div>
            </div>
          </div> */}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage; 