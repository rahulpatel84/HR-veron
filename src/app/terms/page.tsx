import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Small Steps HR',
  description: 'Read the terms and conditions governing the use of Small Steps HR services and website.',
  openGraph: {
    title: 'Small Steps HR - Terms of Service',
    description: 'Terms and conditions for our HR consulting services',
    type: 'website',
    url: 'https://smallsteps-hr.co.uk/terms'
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk/terms'
  },
  robots: {
    index: true,
    follow: true
  }
};

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-[#E8F5E8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Terms & Conditions
          </h1>
          <p className="text-xl text-gray-600">
            These terms govern your use of our website and HR consulting services.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none space-y-8">
            
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-600 mb-2">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
              </p>
            </div>

            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
              <p className="text-gray-600 leading-relaxed">
                Welcome to Small Steps HR. These Terms and Conditions (&quot;Terms&quot;) govern your use of our website 
                and consulting services. By accessing our website or engaging our services, you agree to be 
                bound by these Terms.
              </p>
            </div>

            {/* Services */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Services</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Small Steps HR provides strategic HR consulting services including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>HR strategy development and consulting</li>
                <li>Talent acquisition and recruitment guidance</li>
                <li>Performance management consulting</li>
                <li>Compliance and legal advisory</li>
                <li>Training and development strategy</li>
                <li>Benefits and compensation consulting</li>
              </ul>
            </div>

            {/* Client Responsibilities */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Client Responsibilities</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                As our client, you agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Provide accurate and complete information necessary for our services</li>
                <li>Cooperate in a timely manner with our recommendations and requests</li>
                <li>Pay all fees according to the agreed terms</li>
                <li>Maintain confidentiality of proprietary methodologies shared</li>
                <li>Use our advice and recommendations at your own discretion and risk</li>
              </ul>
            </div>

            {/* Consulting Relationship */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Nature of Consulting Relationship</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our relationship is that of independent contractor and client. We provide strategic advice 
                and recommendations, but you retain full responsibility for:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Implementation of any recommendations</li>
                <li>Compliance with all applicable laws and regulations</li>
                <li>Final decision-making regarding HR policies and practices</li>
                <li>Supervision and management of your employees</li>
              </ul>
            </div>

            {/* Professional Standards */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Professional Standards</h2>
              <p className="text-gray-600 leading-relaxed">
                We strive to provide high-quality consulting services based on current best practices and our 
                professional experience. However, we make no guarantees regarding specific outcomes or results. 
                All advice is provided in good faith and based on the information available at the time of consultation.
              </p>
            </div>

            {/* Confidentiality */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Confidentiality</h2>
              <p className="text-gray-600 leading-relaxed">
                We maintain strict confidentiality regarding all client information and business matters. 
                We will not disclose confidential information to third parties without your written consent, 
                except as required by law. We expect the same level of confidentiality regarding our 
                proprietary methods and recommendations.
              </p>
            </div>

            {/* Payment Terms */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Payment terms will be specified in individual service agreements. Generally:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Fees are due as specified in the consulting agreement</li>
                <li>Late payments may incur additional charges</li>
                <li>All fees are non-refundable unless otherwise specified</li>
                <li>Expenses will be billed separately if applicable</li>
              </ul>
            </div>

            {/* Limitation of Liability */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed">
                To the fullest extent permitted by law, Small Steps HR shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages arising from our services. Our total 
                liability shall not exceed the fees paid for the specific service giving rise to the claim.
              </p>
            </div>

            {/* Intellectual Property */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed">
                All methodologies, frameworks, and materials developed by Small Steps HR remain our intellectual 
                property. You receive a non-exclusive license to use recommendations and deliverables for your 
                internal business purposes only.
              </p>
            </div>

            {/* Termination */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
              <p className="text-gray-600 leading-relaxed">
                Either party may terminate our consulting relationship with written notice as specified in the 
                service agreement. Upon termination, you remain obligated to pay for services rendered up to 
                the termination date.
              </p>
            </div>

            {/* Website Use */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Website Use</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                When using our website, you agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Use the site for lawful purposes only</li>
                <li>Not interfere with the site's operation or security</li>
                <li>Not copy or distribute content without permission</li>
                <li>Respect the intellectual property rights of others</li>
              </ul>
            </div>

            {/* Governing Law */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms are governed by the laws of the United Kingdom. Any disputes shall be 
                resolved through binding arbitration in accordance with the rules of the appropriate 
                legal jurisdiction.
              </p>
            </div>

            {/* Changes to Terms */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to These Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. Updated terms will be posted on our 
                website with a new effective date. Your continued use of our services after changes constitutes 
                acceptance of the updated Terms.
              </p>
            </div>

            {/* Severability */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Severability</h2>
              <p className="text-gray-600 leading-relaxed">
                If any provision of these Terms is found to be unenforceable, the remaining provisions will 
                continue in full force and effect.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-[#E8F5E8] rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="space-y-2 text-gray-600">
                <p><strong>Email:</strong> hannah@smallsteps-hr.co.uk</p>
                <p><strong>Phone:</strong> 07519 150607</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage; 