import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PageHero, Prose } from '@/components/ui';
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

      <PageHero eyebrow="Legal" title="Terms & Conditions" intro="These terms govern your use of our website and HR consulting services." />

      {/* Content Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Prose>
            
            <div className="flex flex-wrap gap-x-8 gap-y-1 rounded-2xl border border-gray-200 bg-[#FAFAF7] px-6 py-4 text-sm">
              <p>
                <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
              </p>
              <p>
                <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
              </p>
            </div>

            {/* Introduction */}
            <div>
              <h2>Introduction</h2>
              <p>
                Welcome to Small Steps HR. These Terms and Conditions (&quot;Terms&quot;) govern your use of our website 
                and consulting services. By accessing our website or engaging our services, you agree to be 
                bound by these Terms.
              </p>
            </div>

            {/* Services */}
            <div>
              <h2>Our Services</h2>
              <p>
                Small Steps HR provides strategic HR consulting services including but not limited to:
              </p>
              <ul>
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
              <h2>Client Responsibilities</h2>
              <p>
                As our client, you agree to:
              </p>
              <ul>
                <li>Provide accurate and complete information necessary for our services</li>
                <li>Cooperate in a timely manner with our recommendations and requests</li>
                <li>Pay all fees according to the agreed terms</li>
                <li>Maintain confidentiality of proprietary methodologies shared</li>
                <li>Use our advice and recommendations at your own discretion and risk</li>
              </ul>
            </div>

            {/* Consulting Relationship */}
            <div>
              <h2>Nature of Consulting Relationship</h2>
              <p>
                Our relationship is that of independent contractor and client. We provide strategic advice 
                and recommendations, but you retain full responsibility for:
              </p>
              <ul>
                <li>Implementation of any recommendations</li>
                <li>Compliance with all applicable laws and regulations</li>
                <li>Final decision-making regarding HR policies and practices</li>
                <li>Supervision and management of your employees</li>
              </ul>
            </div>

            {/* Professional Standards */}
            <div>
              <h2>Professional Standards</h2>
              <p>
                We strive to provide high-quality consulting services based on current best practices and our 
                professional experience. However, we make no guarantees regarding specific outcomes or results. 
                All advice is provided in good faith and based on the information available at the time of consultation.
              </p>
            </div>

            {/* Confidentiality */}
            <div>
              <h2>Confidentiality</h2>
              <p>
                We maintain strict confidentiality regarding all client information and business matters. 
                We will not disclose confidential information to third parties without your written consent, 
                except as required by law. We expect the same level of confidentiality regarding our 
                proprietary methods and recommendations.
              </p>
            </div>

            {/* Payment Terms */}
            <div>
              <h2>Payment Terms</h2>
              <p>
                Payment terms will be specified in individual service agreements. Generally:
              </p>
              <ul>
                <li>Fees are due as specified in the consulting agreement</li>
                <li>Late payments may incur additional charges</li>
                <li>All fees are non-refundable unless otherwise specified</li>
                <li>Expenses will be billed separately if applicable</li>
              </ul>
            </div>

            {/* Limitation of Liability */}
            <div>
              <h2>Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Small Steps HR shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages arising from our services. Our total 
                liability shall not exceed the fees paid for the specific service giving rise to the claim.
              </p>
            </div>

            {/* Intellectual Property */}
            <div>
              <h2>Intellectual Property</h2>
              <p>
                All methodologies, frameworks, and materials developed by Small Steps HR remain our intellectual 
                property. You receive a non-exclusive license to use recommendations and deliverables for your 
                internal business purposes only.
              </p>
            </div>

            {/* Termination */}
            <div>
              <h2>Termination</h2>
              <p>
                Either party may terminate our consulting relationship with written notice as specified in the 
                service agreement. Upon termination, you remain obligated to pay for services rendered up to 
                the termination date.
              </p>
            </div>

            {/* Website Use */}
            <div>
              <h2>Website Use</h2>
              <p>
                When using our website, you agree to:
              </p>
              <ul>
                <li>Use the site for lawful purposes only</li>
                <li>Not interfere with the site's operation or security</li>
                <li>Not copy or distribute content without permission</li>
                <li>Respect the intellectual property rights of others</li>
              </ul>
            </div>

            {/* Governing Law */}
            <div>
              <h2>Governing Law</h2>
              <p>
                These Terms are governed by the laws of the United Kingdom. Any disputes shall be 
                resolved through binding arbitration in accordance with the rules of the appropriate 
                legal jurisdiction.
              </p>
            </div>

            {/* Changes to Terms */}
            <div>
              <h2>Changes to These Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. Updated terms will be posted on our 
                website with a new effective date. Your continued use of our services after changes constitutes 
                acceptance of the updated Terms.
              </p>
            </div>

            {/* Severability */}
            <div>
              <h2>Severability</h2>
              <p>
                If any provision of these Terms is found to be unenforceable, the remaining provisions will 
                continue in full force and effect.
              </p>
            </div>

            {/* Contact Information */}
            <div className="rounded-2xl border border-[#3F4925]/15 bg-[#F7FBF6] p-7">
              <h2>Contact Us</h2>
              <p>
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="mt-3 space-y-1">
                <p><strong>Email:</strong> hannah.sanford@smallsteps-hr.co.uk</p>
                <p><strong>Phone:</strong> 07583 456256</p>
              </div>
            </div>
          </Prose>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage; 