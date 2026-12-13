'use client';

import React from 'react';
import CookieConsent from '@/components/CookieConsent';
import WhatsAppButton from '@/components/WhatsAppButton';
import AgentView from '@/components/AgentView';
import { ViewModeProvider, useViewMode } from '@/components/ViewMode';

function Shell({ children }: { children: React.ReactNode }) {
  const { mode } = useViewMode();
  return (
    <>
      {/* Keep human content mounted (hidden) so page state and SEO markup survive toggling */}
      <div hidden={mode === 'agent'}>{children}</div>
      {mode === 'agent' && <AgentView />}
      <div data-noprint>
        <CookieConsent />
        <WhatsAppButton />
      </div>
    </>
  );
}

const LayoutClient = ({ children }: { children: React.ReactNode }) => (
  <ViewModeProvider>
    <Shell>{children}</Shell>
  </ViewModeProvider>
);

export default LayoutClient;
