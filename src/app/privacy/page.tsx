import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PageHero, Prose } from '@/components/ui';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Small Steps HR',
  description: 'Read our privacy policy to understand how Small Steps HR collects, uses, and protects your personal information.',
  openGraph: {
    title: 'Small Steps HR - Privacy Policy',
    description: 'Our commitment to protecting your privacy',
    type: 'website',
    url: 'https://smallsteps-hr.co.uk/privacy'
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk/privacy'
  },
  robots: {
    index: true,
    follow: true
  }
};

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero eyebrow="Legal" title="Privacy Policy" intro="Your privacy is important to us. This policy explains how we collect, use, and protect your information." />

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
                Small Steps HR (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you visit our website 
                or use our HR consulting services.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2>Information We Collect</h2>
              
              <h3>Personal Information</h3>
              <p>
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul>
                <li>Contact us through our website forms</li>
                <li>Schedule a consultation</li>
                <li>Subscribe to our communications</li>
                <li>Engage our consulting services</li>
              </ul>

              <p>
                This information may include:
              </p>
              <ul>
                <li>Name and contact information (email, phone number)</li>
                <li>Company name and job title</li>
                <li>Information about your business and HR needs</li>
              </ul>

              <h3>Website Usage Information</h3>
              <p>
                We currently do not use cookies, tracking pixels, or analytics tools on our website. 
                We may collect basic server log information such as IP addresses and browser types for 
                security and troubleshooting purposes only.
              </p>
            </div>

            {/* How We Use Information */}
            <div>
              <h2>How We Use Your Information</h2>
              <p>
                We use the information we collect to:
              </p>
              <ul>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Schedule and conduct consultations</li>
                <li>Deliver our HR consulting services</li>
                <li>Send you relevant business communications (with your consent)</li>
                <li>Improve our services and website</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            {/* Information Sharing */}
            <div>
              <h2>Information Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share 
                your information only in the following limited circumstances:
              </p>
              <ul>
                <li>With your explicit consent</li>
                <li>To comply with legal obligations or respond to lawful requests</li>
                <li>To protect our rights, property, or safety, or that of others</li>
                <li>In connection with a business transaction (merger, acquisition, etc.)</li>
              </ul>
            </div>

            {/* Data Security */}
            <div>
              <h2>Data Security</h2>
              <p>
                We implement appropriate technical and organizational security measures to protect your 
                personal information against unauthorized access, alteration, disclosure, or destruction. 
                However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>
            </div>

            {/* Data Retention */}
            <div>
              <h2>Data Retention</h2>
              <p>
                We retain your personal information only for as long as necessary to fulfill the purposes 
                outlined in this policy, unless a longer retention period is required by law. When we no 
                longer need your information, we will securely delete or anonymize it.
              </p>
            </div>

            {/* Your Rights */}
            <div>
              <h2>Your Rights</h2>
              <p>
                You have the right to:
              </p>
              <ul>
                <li>Access and review the personal information we have about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent where processing is based on consent</li>
              </ul>
            </div>

            {/* Third-Party Links */}
            <div>
              <h2>Third-Party Links</h2>
              <p>
                Our website may contain links to third-party sites. We are not responsible for the privacy 
                practices or content of these external sites. We encourage you to review their privacy 
                policies before providing any personal information.
              </p>
            </div>

            {/* Children's Privacy */}
            <div>
              <h2>Children's Privacy</h2>
              <p>
                Our services are not directed to individuals under 18 years of age. We do not knowingly 
                collect personal information from children under 18. If you become aware that a child has 
                provided us with personal information, please contact us.
              </p>
            </div>

            {/* Changes to Policy */}
            <div>
              <h2>Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material 
                changes by posting the new policy on this page and updating the "Last Updated" date. 
                Your continued use of our services after such changes constitutes acceptance of the updated policy.
              </p>
            </div>

            {/* Cookies and Tracking */}
            <div>
              <h2>Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to enhance your browsing experience, 
                analyze website traffic, and personalize content. Our cookie policy is designed to be 
                transparent and give you control over your data.
              </p>
              
              <h3>Types of Cookies We Use</h3>
              <ul>
                <li>
                  <strong>Necessary Cookies:</strong> Essential for website functionality, 
                  including navigation and security. These cannot be disabled.
                </li>
                <li>
                  <strong>Analytics Cookies:</strong> Help us understand how visitors interact 
                  with our website, allowing us to improve our services and user experience.
                </li>
                <li>
                  <strong>Marketing Cookies:</strong> Used to deliver more relevant advertising 
                  and measure the effectiveness of our marketing efforts.
                </li>
              </ul>
              
              <p>
                You can manage your cookie preferences at any time using the cookie consent widget 
                available on our website. By continuing to use our site, you consent to the use of 
                cookies as described in this policy.
              </p>
            </div>

            {/* Contact Information */}
            <div className="rounded-2xl border border-[#3F4925]/15 bg-[#F7FBF6] p-7">
              <h2>Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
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

export default PrivacyPage; 