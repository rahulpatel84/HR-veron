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
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50 p-3 sm:p-4">
      <div className="max-w-6xl mx-auto">
        {/* Mobile Layout */}
        <div className="block lg:hidden">
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-1">🍪 Cookie Preferences</h3>
              <p className="text-sm text-gray-600 leading-tight">
                We use cookies to enhance your experience. Customize your preferences below.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="necessary-cookies-mobile" 
                  checked={preferences.necessary}
                  onChange={() => {}} // Necessary cookies always on
                  className="h-3 w-3 text-[#3F4925] rounded mr-1 flex-shrink-0"
                />
                <label htmlFor="necessary-cookies-mobile" className="text-gray-700 truncate">
                  Necessary
                </label>
              </div>
              
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="analytics-cookies-mobile" 
                  checked={preferences.analytics}
                  onChange={() => togglePreference('analytics')}
                  className="h-3 w-3 text-[#3F4925] rounded mr-1 flex-shrink-0"
                />
                <label htmlFor="analytics-cookies-mobile" className="text-gray-700 truncate">
                  Analytics
                </label>
              </div>
              
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="marketing-cookies-mobile" 
                  checked={preferences.marketing}
                  onChange={() => togglePreference('marketing')}
                  className="h-3 w-3 text-[#3F4925] rounded mr-1 flex-shrink-0"
                />
                <label htmlFor="marketing-cookies-mobile" className="text-gray-700 truncate">
                  Marketing
                </label>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={handleAcceptSelected}
                className="flex-1 px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors text-sm"
              >
                Save
              </button>
              
              <button 
                onClick={handleAcceptAll}
                className="flex-1 px-3 py-2 bg-[#3F4925] text-white rounded-md hover:bg-green-800 transition-colors text-sm"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between">
          <div className="flex-grow mr-4">
            <h3 className="text-lg font-bold text-gray-900 inline-block mr-2">🍪 Cookie Preferences</h3>
            <span className="text-sm text-gray-600">
              We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. You can customize your cookie preferences below.
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input 
                type="checkbox" 
                id="necessary-cookies-desktop" 
                checked={preferences.necessary}
                onChange={() => {}} // Necessary cookies always on
                className="h-4 w-4 text-[#3F4925] rounded mr-2"
              />
              <label htmlFor="necessary-cookies-desktop" className="text-sm text-gray-700">
                Necessary
              </label>
            </div>
            
            <div className="flex items-center">
              <input 
                type="checkbox" 
                id="analytics-cookies-desktop" 
                checked={preferences.analytics}
                onChange={() => togglePreference('analytics')}
                className="h-4 w-4 text-[#3F4925] rounded mr-2"
              />
              <label htmlFor="analytics-cookies-desktop" className="text-sm text-gray-700">
                Analytics
              </label>
            </div>
            
            <div className="flex items-center">
              <input 
                type="checkbox" 
                id="marketing-cookies-desktop" 
                checked={preferences.marketing}
                onChange={() => togglePreference('marketing')}
                className="h-4 w-4 text-[#3F4925] rounded mr-2"
              />
              <label htmlFor="marketing-cookies-desktop" className="text-sm text-gray-700">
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
    </div>
  );
};

export default CookieConsent; 