'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';
import { PageHero } from '@/components/ui';
import { business, services } from '@/data/business';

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
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    // International phone number formats: +[country code] followed by 7-15 digits
    // Allows optional spaces, dashes, parentheses for formatting
    const phoneRegex = /^(\+\d{1,4}[\s-]?)?(\(?\d{1,4}\)?[\s-]?)?[\d\s-]{7,15}$/;
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    // Must have at least 7 digits and at most 15 digits after cleaning
    const digitCount = (cleanPhone.match(/\d/g) || []).length;
    return phoneRegex.test(phone) && digitCount >= 7 && digitCount <= 15;
  };

  const validateForm = (): boolean => {
    const errors: {[key: string]: string} = {};

    // Email validation
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address (e.g., user@company.com)';
    }

    // Phone validation
    if (!formData.phone) {
      errors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      errors.phone = 'Please enter a valid phone number (e.g., +44 7123 456789, +1 555 123 4567)';
    }

    // Other required fields
    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }
    if (!formData.serviceType) {
      errors.serviceType = 'Please select a service';
    }
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear validation error for this field when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form before submitting
    if (!validateForm()) {
      return; // Stop submission if validation fails
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Send to Formspree for email handling (this should work fine)
      const formspreeResponse = await fetch('https://formspree.io/f/mrblawkz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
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

      // Try to send to Slack webhook, but don't let it fail the form submission
      try {
        // Create a simpler payload for Slack
        const slackPayload = {
          text: `🆕 New Contact Form Submission from ${formData.firstName} ${formData.lastName}`,
          attachments: [
            {
              color: "good",
              fields: [
                { title: "Name", value: `${formData.firstName} ${formData.lastName}`, short: true },
                { title: "Email", value: formData.email, short: true },
                { title: "Phone", value: formData.phone, short: true },
                { title: "Company", value: formData.companyName || 'Not provided', short: true },
                { title: "Service", value: formData.serviceType, short: false },
                { title: "Message", value: formData.message, short: false }
              ],
              footer: "Contact Form",
              ts: Math.floor(Date.now() / 1000)
            }
          ]
        };

        const slackWebhookUrl = 'https://hooks.slack.com/services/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';
        
        await fetch(slackWebhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(slackPayload),
          mode: 'no-cors' // This bypasses CORS but you won't get response status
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
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldCls = (name: string) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-gray-100 ${
      validationErrors[name] ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-[#3F4925] focus:ring-[#3F4925]/10'
    }`;

  const labelCls = 'mb-2 block text-sm font-medium text-gray-900';

  const FieldError = ({ name }: { name: string }) =>
    validationErrors[name] ? (
      <p className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
        <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {validationErrors[name]}
      </p>
    ) : null;

  const channels = [
    {
      label: 'Book a free call',
      value: '30 minutes, via Google Meet',
      href: business.contact.booking,
      external: true,
      icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5',
    },
    {
      label: 'Email',
      value: business.contact.email,
      href: `mailto:${business.contact.email}`,
      icon: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
    },
    {
      label: 'Phone',
      value: business.contact.phoneDisplay,
      href: `tel:${business.contact.phoneE164}`,
      icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    },
    {
      label: 'WhatsApp',
      value: 'Message Hannah directly',
      href: business.contact.whatsapp,
      external: true,
      icon: 'M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about
            <br />
            <span className="gradient-text">your team.</span>
          </>
        }
        intro="Tell me a little about your business and what you need help with. I'll get back to you within 24 hours — completely confidential, no obligation."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 lg:px-8">
          {/* Contact channels */}
          <aside className="space-y-4 lg:sticky lg:top-28">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#3F4925]/30 hover:shadow-lg hover:shadow-[#3F4925]/5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E8] text-[#3F4925] transition group-hover:bg-[#3F4925] group-hover:text-white">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d={c.icon} />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-gray-900">{c.label}</span>
                  <span className="block truncate text-sm text-gray-500">{c.value}</span>
                </span>
                <span className="ml-auto text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-[#3F4925]">→</span>
              </a>
            ))}

            <div className="rounded-2xl bg-[#FAFAF7] p-6">
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  ['24h', 'Response'],
                  ['Free', 'First call'],
                  ['100%', 'Confidential'],
                ].map(([a, b]) => (
                  <div key={b}>
                    <div className="text-xl font-semibold text-[#3F4925]">{a}</div>
                    <div className="mt-0.5 text-xs text-gray-500">{b}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="rounded-[1.75rem] border border-gray-200 bg-white p-6 shadow-xl shadow-gray-900/[0.03] sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Send a message</h2>
            <p className="mt-1 text-sm text-gray-500">Fields marked * are required.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelCls}>First name *</label>
                  <input type="text" id="firstName" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleChange} required className={fieldCls('firstName')} placeholder="Jane" />
                  <FieldError name="firstName" />
                </div>
                <div>
                  <label htmlFor="lastName" className={labelCls}>Last name *</label>
                  <input type="text" id="lastName" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} required className={fieldCls('lastName')} placeholder="Smith" />
                  <FieldError name="lastName" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={labelCls}>Email *</label>
                  <input type="email" id="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className={fieldCls('email')} placeholder="jane@company.co.uk" />
                  <FieldError name="email" />
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>Phone *</label>
                  <input type="tel" id="phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} required className={fieldCls('phone')} placeholder="+44 7123 456789" />
                  <FieldError name="phone" />
                </div>
              </div>

              <div>
                <label htmlFor="companyName" className={labelCls}>Company <span className="font-normal text-gray-400">(optional)</span></label>
                <input type="text" id="companyName" name="companyName" autoComplete="organization" value={formData.companyName} onChange={handleChange} className={fieldCls('companyName')} placeholder="Acme Ltd" />
              </div>

              <div>
                <label htmlFor="serviceType" className={labelCls}>What do you need help with? *</label>
                <select id="serviceType" name="serviceType" value={formData.serviceType} onChange={handleChange} required className={`${fieldCls('serviceType')} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22%236B7280%22 stroke-width=%222%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M19 9l-7 7-7-7%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}>
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                <FieldError name="serviceType" />
              </div>

              <div>
                <label htmlFor="message" className={labelCls}>Message *</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className={`${fieldCls('message')} resize-y`} placeholder="Team size, what's happening, and how I can help…"></textarea>
                <FieldError name="message" />
              </div>

              {submitStatus === 'success' && (
                <div role="status" className="rounded-xl border border-[#3F4925]/20 bg-[#E8F5E8] px-4 py-3 text-sm font-medium text-[#2D3518]">
                  Thank you — your message is on its way. I&apos;ll get back to you within 24 hours.
                </div>
              )}
              {submitStatus === 'error' && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  Something went wrong. Please try again, or email {business.contact.email}.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[#3F4925] px-8 py-4 font-semibold text-white shadow-lg shadow-[#3F4925]/20 transition hover:-translate-y-0.5 hover:bg-[#2D3518] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? 'Sending…' : 'Send message →'}
              </button>
              <p className="text-center text-xs text-gray-400">
                By sending, you agree to our <a href="/privacy" className="underline hover:text-[#3F4925]">privacy policy</a>.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
