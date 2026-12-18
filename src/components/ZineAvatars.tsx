import React from 'react';
import { TeamMemberId } from '../types';

export const TeamAvatar: React.FC<{
  id: TeamMemberId | 'unassigned';
  className?: string;
}> = ({ id, className = 'w-14 h-14' }) => {
  if (id === 'kaawya') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#8FA382" fillOpacity="0.22" />
        {/* Hair & beanie */}
        <path
          d="M17 31C17 20.5 23.7 13 32 13C40.3 13 47 20.5 47 31V44C47 46 45 48 42 48H22C19 48 17 46 17 44V31Z"
          fill="#2D2A26"
        />
        <path
          d="M19 25C19 16.5 24.8 11 32 11C39.2 11 45 16.5 45 25H19Z"
          fill="#8FA382"
        />
        <rect x="18" y="23" width="28" height="5" rx="2.5" fill="#738767" />
        {/* Face */}
        <circle cx="32" cy="34" r="10.5" fill="#F2D2B6" />
        {/* Eyes & smile */}
        <circle cx="28.5" cy="33.5" r="1.4" fill="#242220" />
        <circle cx="35.5" cy="33.5" r="1.4" fill="#242220" />
        <path
          d="M28.5 38.2C29.8 39.8 34.2 39.8 35.5 38.2"
          stroke="#242220"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Tiny sketch pencil behind ear */}
        <path d="M43 27L50 20" stroke="#E09F87" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'dwisha') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#B8A9E6" fillOpacity="0.28" />
        {/* Long wavy dark hair */}
        <path
          d="M17 31C17 20 23.5 14 32 14C40.5 14 47 20 47 31V45C47 47 45 48 42.5 48H21.5C19 48 17 47 17 45V31Z"
          fill="#26202E"
        />
        {/* Headphones */}
        <path
          d="M18.5 34V29C18.5 21.5 24.5 15.5 32 15.5C39.5 15.5 45.5 21.5 45.5 29V34"
          stroke="#7C4DBA"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect x="15.5" y="29" width="5" height="10" rx="2.5" fill="#7C4DBA" />
        <rect x="43.5" y="29" width="5" height="10" rx="2.5" fill="#7C4DBA" />
        {/* Face */}
        <circle cx="32" cy="34" r="10.5" fill="#D9A37C" />
        {/* Parted bangs */}
        <path d="M22 28C25 24 29 23.5 32 25.5C35 23.5 39 24 42 28" fill="#26202E" />
        {/* Warm eyes & smile */}
        <circle cx="28.5" cy="33.5" r="1.4" fill="#201D1E" />
        <circle cx="35.5" cy="33.5" r="1.4" fill="#201D1E" />
        <path
          d="M28.5 38.2C30 39.8 34 39.8 35.5 38.2"
          stroke="#201D1E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Small lavender star pin */}
        <circle cx="40.5" cy="24.5" r="2.1" fill="#B8A9E6" />
      </svg>
    );
  }

  if (id === 'teesha') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#E09F87" fillOpacity="0.22" />
        {/* Sleek shoulder-length hair */}
        <path
          d="M17 32C17 20.5 23.5 14 32 14C40.5 14 47 20.5 47 32V46H17V32Z"
          fill="#2B2129"
        />
        {/* Face */}
        <circle cx="32" cy="34" r="10.5" fill="#E8B896" />
        {/* Bangs */}
        <path d="M22 27C25.5 23.5 30 23.5 32 25.5C34 23.5 38.5 23.5 42 27" fill="#2B2129" />
        {/* Minimal creative glasses */}
        <circle cx="28" cy="34" r="3.4" stroke="#6D1D8E" strokeWidth="1.5" />
        <circle cx="36" cy="34" r="3.4" stroke="#6D1D8E" strokeWidth="1.5" />
        <line x1="31.4" y1="34" x2="32.6" y2="34" stroke="#6D1D8E" strokeWidth="1.5" />
        <circle cx="28" cy="34" r="1.1" fill="#201D1E" />
        <circle cx="36" cy="34" r="1.1" fill="#201D1E" />
        <path
          d="M29 39C30.5 40.3 33.5 40.3 35 39"
          stroke="#201D1E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Tiny design stylus / pencil */}
        <path d="M44 26L50 19" stroke="#7C4DBA" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'joshita') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#8FA382" fillOpacity="0.22" />
        {/* High bun & dark hair */}
        <circle cx="32" cy="14" r="5.5" fill="#201D1E" />
        <path
          d="M18 32C18 21.5 24 16 32 16C40 16 46 21.5 46 32V46H18V32Z"
          fill="#201D1E"
        />
        {/* Face */}
        <circle cx="32" cy="34" r="10.5" fill="#CE9470" />
        {/* Eyes & gentle smile */}
        <circle cx="28.5" cy="33.5" r="1.4" fill="#201D1E" />
        <circle cx="35.5" cy="33.5" r="1.4" fill="#201D1E" />
        <path
          d="M28.5 38.2C30 39.8 34 39.8 35.5 38.2"
          stroke="#201D1E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Tiny music note / pin */}
        <circle cx="42" cy="24" r="2.1" fill="#E09F87" />
        <path d="M44 24V18L48 19" stroke="#7C4DBA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Whoever is free (shared paper airplane / notes)
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#B8A9E6" fillOpacity="0.2" />
      <path
        d="M16 34L47 20L37 46L29 37L16 34Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M47 20L29 37"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="21" r="2.5" fill="#8FA382" />
      <circle cx="45" cy="43" r="2.5" fill="#E09F87" />
    </svg>
  );
};
