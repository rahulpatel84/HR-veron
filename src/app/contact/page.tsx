'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Send to Formspree for email handling
      const formspreeResponse = await fetch('https://formspree.io/f/xwpqqrvj', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          company: formData.companyName,
          service: formData.serviceType,
          message: formData.message,
          _subject: `New HR consultation request from ${formData.firstName} ${formData.lastName}`,
          _replyto: formData.email
        })
      });

      // Send to Slack webhook directly
      const slackMessage = {
        text: "🆕 New Contact Form Submission",
        blocks: [
          {
            type: "header",
            text: {
              type: "plain_text",
              text: "🆕 New Contact Form Submission"
            }
          },
          {
            type: "section",
            fields: [
              {
                type: "mrkdwn",
                text: `*Name:*\n${formData.firstName} ${formData.lastName}`
              },
              {
                type: "mrkdwn",
                text: `*Email:*\n${formData.email}`
              }
            ]
          },
          {
            type: "section",
            fields: [
              {
                type: "mrkdwn",
                text: `*Phone:*\n${formData.phone}`
              },
              {
                type: "mrkdwn",
                text: `*Company:*\n${formData.companyName || 'Not provided'}`
              }
            ]
          },
          {
            type: "section",
            fields: [
              {
                type: "mrkdwn",
                text: `*Service of Interest:*\n${formData.serviceType}`
              }
            ]
          },
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `*Message:*\n${formData.message}`
            }
          },
          {
            type: "divider"
          },
          {
            type: "context",
            elements: [
              {
                type: "mrkdwn",
                text: `📅 Submitted: ${new Date().toLocaleString()}`
              }
            ]
          }
        ]
      };

      // Send to Slack webhook
      const slackWebhookUrl = 'https://hooks.slack.com/services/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';
      
      try {
        await fetch(slackWebhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(slackMessage),
        });
      } catch (slackError) {
        console.warn('Slack notification failed:', slackError);
        // Don't fail the form submission if Slack fails
      }

      if (formspreeResponse.ok) {
        setSubmitStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          companyName: '',
          serviceType: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-[#E8F5E8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Let&apos;s Connect
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Ready to transform your HR strategy? Fill out the form below, and I&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="pb-20 bg-gray-50 -mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-200 transform hover:shadow-2xl transition-shadow duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-[#3F4925] mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-[#3F4925] placeholder:opacity-60 text-[#3F4925]"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-[#3F4925] mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-[#3F4925] placeholder:opacity-60 text-[#3F4925]"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#3F4925] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-[#3F4925] placeholder:opacity-60 text-[#3F4925]"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#3F4925] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-[#3F4925] placeholder:opacity-60 text-[#3F4925]"
                    placeholder="+44 7123 456789"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-[#3F4925] mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-[#3F4925] placeholder:opacity-60 text-[#3F4925]"
                  placeholder="(optional)"
                />
              </div>

              <div>
                <label htmlFor="serviceType" className="block text-sm font-medium text-[#3F4925] mb-2">
                  Service of Interest *
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed text-[#3F4925]"
                >
                  <option value="">Select a Service</option>
                  <option value="talent-acquisition">Talent Acquisition & Recruitment</option>
                  <option value="performance-management">Performance Management Consulting</option>
                  <option value="hr-compliance">HR Compliance & Legal Consulting</option>
                  <option value="benefits">Employee Benefits & Compensation</option>
                  <option value="hr-strategy">HR Strategy & Consulting</option>
                  <option value="training">Training & Development</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#3F4925] mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3F4925] focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-[#3F4925] placeholder:opacity-60 text-[#3F4925]"
                  placeholder="Tell me about your HR needs..."
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                  Thank you for your message! I&apos;ll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                  Oops! Something went wrong. Please try again.
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-[#3F4925] text-white font-semibold rounded-xl hover:bg-[#2D3518] transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage; 