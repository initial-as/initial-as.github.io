import React from 'react';

export default function AdmonitionIconTip(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}>
      <path
        fill="currentColor"
        fillOpacity="0.16"
        d="M15 14c.2-1 .4-1.8 1-2.5 1.3-1.5 2-3.2 2-5.5A6 6 0 0 0 6 6c0 2.3.8 4 2 5.5.6.7.8 1.5 1 2.5"
      />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}
