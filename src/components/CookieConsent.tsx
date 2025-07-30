'use client';

import React, { useState, useEffect } from 'react';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Check if user has already made a cookie choice
    const cookieConsent = localStorage.getItem('cookie-consent');
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    setPreferences({
      necessary: true,
      analytics: true,
      marketing: true
    });
    saveCookiePreferences(true, true, true);
  };

  const handleAcceptSelected = () => {
    saveCookiePreferences(
      preferences.necessary, 
      preferences.analytics, 
      preferences.marketing
    );
  };

  const saveCookiePreferences = (necessary: boolean, analytics: boolean, marketing: boolean) => {
    // Save preferences to localStorage
    localStorage.setItem('cookie-consent', JSON.stringify({
      necessary,
      analytics,
      marketing,
      timestamp: new Date().toISOString()
    }));

    // Apply cookie preferences
    if (necessary) {
      // Enable necessary cookies (always on)
      document.cookie = 'necessary=true; path=/; SameSite=Strict; Secure';
    }

    if (analytics) {
      // Enable analytics cookies
      document.cookie = 'analytics=true; path=/; SameSite=Strict; Secure';
      // You can add Google Analytics or other tracking here
    }

    if (marketing) {
      // Enable marketing cookies
      document.cookie = 'marketing=true; path=/; SameSite=Strict; Secure';
      // You can add marketing pixel tracking here
    }

    // Hide the consent modal
    setIsVisible(false);
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key !== 'necessary') {  // Necessary cookies can't be disabled
      setPreferences(prev => ({
        ...prev,
        [key]: !prev[key]
      }));
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50 p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex-grow mr-4 whitespace-nowrap overflow-hidden text-ellipsis">
          <h3 className="text-lg font-bold text-gray-900 inline-block mr-2">🍪 Cookie Preferences</h3>
          <span className="text-sm text-gray-600">
            We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. You can customize your cookie preferences below.
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="necessary-cookies" 
              checked={preferences.necessary}
              onChange={() => {}} // Necessary cookies always on
              className="form-checkbox h-4 w-4 text-green-600 rounded mr-2"
            />
            <label htmlFor="necessary-cookies" className="text-sm text-gray-700">
              Necessary
            </label>
          </div>
          
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="analytics-cookies" 
              checked={preferences.analytics}
              onChange={() => togglePreference('analytics')}
              className="form-checkbox h-4 w-4 text-green-600 rounded mr-2"
            />
            <label htmlFor="analytics-cookies" className="text-sm text-gray-700">
              Analytics
            </label>
          </div>
          
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="marketing-cookies" 
              checked={preferences.marketing}
              onChange={() => togglePreference('marketing')}
              className="form-checkbox h-4 w-4 text-green-600 rounded mr-2"
            />
            <label htmlFor="marketing-cookies" className="text-sm text-gray-700">
              Marketing
            </label>
          </div>
          
          <button 
            onClick={handleAcceptSelected}
            className="px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            Save Preferences
          </button>
          
          <button 
            onClick={handleAcceptAll}
            className="px-4 py-2 bg-[#3F4925] text-white rounded-md hover:bg-green-800 transition-colors whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent; 