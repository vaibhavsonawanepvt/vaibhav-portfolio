import React from 'react';

export const Github = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Linkedin = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Flutter Brand Icon
export const FlutterIcon = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37zM6 15.7L9.699 12 6 8.3 2.3 12 6 15.7zm8.314 8.3l7.37-7.37H14.314L10.615 20.33 14.314 24z" fill="#02569B"/>
    <path d="M14.314 16.63h7.37L17.999 13 14.314 16.63z" fill="#0175C2"/>
    <path d="M9.699 12l4.615 4.63 3.685-3.63L14.314 9.37 9.699 12z" fill="#29B6F6"/>
  </svg>
);

// PostgreSQL Brand Icon
export const PostgresIcon = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.477 2 12c0 3.868 2.19 7.227 5.412 8.91L7 22l3.412-1.09C10.925 20.96 11.458 21 12 21c5.523 0 10-4.477 10-10S17.523 2 12 2z" stroke="#336791" fill="rgba(51, 103, 145, 0.2)"/>
    <path d="M8.5 10c0-1.5 1.5-2.5 3.5-2.5s3.5 1 3.5 2.5c0 2-3.5 3-3.5 5.5" stroke="#336791"/>
    <circle cx="12" cy="18" r="0.8" fill="#336791"/>
  </svg>
);

// Cloud & Hosting Icon
export const CloudHostingIcon = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" stroke="#38bdf8"/>
    <path d="M12 12v9" stroke="#6366f1"/>
    <path d="m8 17 4-4 4 4" stroke="#6366f1"/>
  </svg>
);

// React Brand Icon
export const ReactIcon = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#00d8ff"
    strokeWidth="1.5"
    className={className}
  >
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.8" fill="#00d8ff" />
  </svg>
);
