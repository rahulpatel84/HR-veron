'use client';

import React from 'react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = '447519150607';
  const message = encodeURIComponent("Hi Hannah, I'd like to learn more about your HR services.");
  const href = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-[60] w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl border border-white flex items-center justify-center transition-transform duration-200 hover:scale-105"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-7 h-7"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.11 17.19c-.28-.15-1.65-.81-1.9-.9-.26-.1-.45-.15-.64.15-.19.3-.73.9-.9 1.09-.17.19-.34.21-.62.08-.28-.13-1.2-.44-2.28-1.4-.84-.75-1.4-1.67-1.56-1.95-.16-.28-.02-.43.12-.58.12-.12.28-.31.41-.46.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.46-.06-.15-.64-1.54-.88-2.11-.23-.56-.47-.49-.64-.5l-.55-.01c-.19 0-.5.07-.76.33-.26.26-1 1-1 2.43s1.02 2.82 1.16 3.02c.14.19 2 3.05 4.85 4.29.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.55-.08 1.65-.67 1.89-1.31.23-.64.23-1.2.16-1.31-.07-.11-.25-.18-.53-.33z"/>
        <path d="M26.66 5.34C23.74 2.42 20 1 16.03 1 8.21 1 1.87 7.34 1.87 15.16c0 2.47.64 4.89 1.86 7.02L1 31l8.99-2.66c2.06 1.12 4.39 1.71 6.78 1.71h.01c7.82 0 14.16-6.34 14.16-14.16 0-3.96-1.54-7.7-4.44-10.55zM16.77 27.77h-.01c-2.18 0-4.31-.58-6.17-1.66l-.44-.26-5.34 1.58 1.52-5.2-.29-.47c-1.16-1.88-1.77-4.04-1.77-6.27 0-6.64 5.41-12.05 12.05-12.05 3.22 0 6.25 1.25 8.52 3.52 2.27 2.27 3.52 5.3 3.52 8.52 0 6.64-5.41 12.05-12.05 12.05z"/>
      </svg>
    </a>
  );
};

export default WhatsAppButton;


