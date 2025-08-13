'use client';

import React from 'react';
import CookieConsent from '@/components/CookieConsent';
import WhatsAppButton from '@/components/WhatsAppButton';

const LayoutClient = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <CookieConsent />
      <WhatsAppButton />
    </>
  );
};

export default LayoutClient; 