import React from 'react';

export default function AdmonitionIconInfo(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.16" />
      <path d="M12 16v-4.5" />
      <path d="M12 8h.01" />
    </svg>
  );
}
