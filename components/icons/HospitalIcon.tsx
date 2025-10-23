
import React from 'react';

export const HospitalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 6v4" />
    <path d="M14 8h-4" />
    <path d="M20 10.33V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9.67" />
    <path d="M20 6.67V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v.67" />
    <path d="m12 12-4.24 4.24" />
    <path d="m16.24 12-4.24 4.24" />
  </svg>
);
