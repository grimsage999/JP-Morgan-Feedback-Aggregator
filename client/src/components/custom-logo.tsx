import React from 'react';

interface CustomLogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'text';
}

export function CustomLogo({ className = "w-12 h-12", variant = 'full' }: CustomLogoProps) {
  if (variant === 'icon') {
    return (
      <div className={`${className} relative`}>
        <svg viewBox="0 0 48 48" className="w-full h-full">
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          
          {/* Main Shield Shape */}
          <path
            d="M24 4 L38 10 L38 20 Q38 30 24 44 Q10 30 10 20 L10 10 Z"
            fill="url(#logoGradient)"
            className="drop-shadow-lg"
          />
          
          {/* Inner Brain/AI Network */}
          <circle cx="24" cy="18" r="3" fill="white" opacity="0.9" />
          <circle cx="18" cy="24" r="2.5" fill="white" opacity="0.8" />
          <circle cx="30" cy="24" r="2.5" fill="white" opacity="0.8" />
          <circle cx="24" cy="30" r="2" fill="white" opacity="0.7" />
          
          {/* Connecting Lines (Neural Network) */}
          <line x1="24" y1="18" x2="18" y2="24" stroke="white" strokeWidth="1.5" opacity="0.6" />
          <line x1="24" y1="18" x2="30" y2="24" stroke="white" strokeWidth="1.5" opacity="0.6" />
          <line x1="18" y1="24" x2="24" y2="30" stroke="white" strokeWidth="1.5" opacity="0.6" />
          <line x1="30" y1="24" x2="24" y2="30" stroke="white" strokeWidth="1.5" opacity="0.6" />
          
          {/* Financial Chart Element */}
          <path
            d="M14 34 L20 28 L26 32 L34 26"
            stroke="url(#accentGradient)"
            strokeWidth="2"
            fill="none"
            className="drop-shadow-sm"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={`${className} flex items-center space-x-2`}>
        <span className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          FeedbackAI
        </span>
        <span className="text-gray-600 text-sm font-medium">Intelligence</span>
      </div>
    );
  }

  return (
    <div className={`${className} flex items-center space-x-3`}>
      <CustomLogo variant="icon" className="w-10 h-10" />
      <CustomLogo variant="text" className="flex-1" />
    </div>
  );
}