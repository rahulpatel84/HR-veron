'use client';

import React from 'react';
import CookieConsent from '@/components/CookieConsent';

const LayoutClient = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <CookieConsent />
    </>
  );
};

export default LayoutClient; 