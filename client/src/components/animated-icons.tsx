import React from 'react';

interface AnimatedIconProps {
  className?: string;
  color?: string;
}

export function AIProcessingIcon({ className = "w-6 h-6", color = "#3b82f6" }: AnimatedIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      
      {/* Central Core */}
      <circle cx="12" cy="12" r="3" fill="url(#aiGradient)">
        <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
      </circle>
      
      {/* Orbiting Nodes */}
      <circle cx="18" cy="12" r="1.5" fill={color} opacity="0.8">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 12 12;360 12 12"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="6" cy="12" r="1.5" fill={color} opacity="0.6">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="180 12 12;540 12 12"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="12" cy="6" r="1" fill={color} opacity="0.5">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="90 12 12;450 12 12"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="12" cy="18" r="1" fill={color} opacity="0.5">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="270 12 12;630 12 12"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      
      {/* Connecting Lines */}
      <line x1="12" y1="12" x2="18" y2="12" stroke={color} strokeWidth="0.5" opacity="0.4">
        <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" repeatCount="indefinite" />
      </line>
      <line x1="12" y1="12" x2="6" y2="12" stroke={color} strokeWidth="0.5" opacity="0.4">
        <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite" />
      </line>
    </svg>
  );
}

export function DataFlowIcon({ className = "w-6 h-6", color = "#059669" }: AnimatedIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color}>
            <animate attributeName="stop-color" values={`${color};#10b981;${color}`} dur="3s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#10b981">
            <animate attributeName="stop-color" values={`#10b981;${color};#10b981`} dur="3s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
      </defs>
      
      {/* Data Flow Path */}
      <path 
        d="M3 12 Q8 8 12 12 T21 12" 
        stroke="url(#dataGradient)" 
        strokeWidth="2" 
        fill="none"
        strokeDasharray="4 2"
      >
        <animate attributeName="stroke-dashoffset" values="0;-12;0" dur="2s" repeatCount="indefinite" />
      </path>
      
      {/* Data Points */}
      <circle cx="3" cy="12" r="2" fill={color}>
        <animate attributeName="r" values="1.5;2.5;1.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="12" cy="12" r="2" fill={color}>
        <animate attributeName="r" values="2;3;2" dur="2s" repeatCount="indefinite" begin="0.5s" />
      </circle>
      <circle cx="21" cy="12" r="2" fill={color}>
        <animate attributeName="r" values="1.5;2.5;1.5" dur="2s" repeatCount="indefinite" begin="1s" />
      </circle>
    </svg>
  );
}

export function SecurityShieldIcon({ className = "w-6 h-6", color = "#dc2626" }: AnimatedIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <radialGradient id="shieldGradient" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      
      {/* Shield Base */}
      <path
        d="M12 2 L20 6 V12 C20 18 12 22 12 22 C12 22 4 18 4 12 V6 L12 2 Z"
        fill="url(#shieldGradient)"
      >
        <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
      </path>
      
      {/* Checkmark */}
      <path
        d="M8 12 L11 15 L16 9"
        stroke="white"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <animate attributeName="stroke-dasharray" values="0 20;20 20" dur="1s" begin="0.5s" fill="freeze" />
        <animate attributeName="stroke-dashoffset" values="20;0" dur="1s" begin="0.5s" fill="freeze" />
      </path>
      
      {/* Protective Glow */}
      <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth="0.5" opacity="0.3">
        <animate attributeName="r" values="8;12;8" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.1;0.4;0.1" dur="4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function TrendAnalysisIcon({ className = "w-6 h-6", color = "#7c3aed" }: AnimatedIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id="trendGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      
      {/* Chart Bars */}
      <rect x="3" y="18" width="3" height="3" fill="url(#trendGradient)">
        <animate attributeName="height" values="3;8;3" dur="2s" repeatCount="indefinite" />
        <animate attributeName="y" values="18;13;18" dur="2s" repeatCount="indefinite" />
      </rect>
      <rect x="8" y="16" width="3" height="5" fill="url(#trendGradient)">
        <animate attributeName="height" values="5;10;5" dur="2s" repeatCount="indefinite" begin="0.3s" />
        <animate attributeName="y" values="16;11;16" dur="2s" repeatCount="indefinite" begin="0.3s" />
      </rect>
      <rect x="13" y="14" width="3" height="7" fill="url(#trendGradient)">
        <animate attributeName="height" values="7;12;7" dur="2s" repeatCount="indefinite" begin="0.6s" />
        <animate attributeName="y" values="14;9;14" dur="2s" repeatCount="indefinite" begin="0.6s" />
      </rect>
      <rect x="18" y="12" width="3" height="9" fill="url(#trendGradient)">
        <animate attributeName="height" values="9;14;9" dur="2s" repeatCount="indefinite" begin="0.9s" />
        <animate attributeName="y" values="12;7;12" dur="2s" repeatCount="indefinite" begin="0.9s" />
      </rect>
      
      {/* Trend Line */}
      <path
        d="M4.5 19.5 L9.5 16.5 L14.5 14.5 L19.5 11.5"
        stroke="#f59e0b"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      >
        <animate attributeName="stroke-dasharray" values="0 40;40 40" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-dashoffset" values="40;0" dur="3s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

export function RealTimeIcon({ className = "w-6 h-6", color = "#f59e0b" }: AnimatedIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <radialGradient id="realTimeGradient" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      
      {/* Central Pulse */}
      <circle cx="12" cy="12" r="4" fill="url(#realTimeGradient)">
        <animate attributeName="r" values="3;6;3" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
      </circle>
      
      {/* Radiating Circles */}
      <circle cx="12" cy="12" r="8" fill="none" stroke={color} strokeWidth="1" opacity="0.6">
        <animate attributeName="r" values="6;10;14" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0.2;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="12" cy="12" r="8" fill="none" stroke={color} strokeWidth="1" opacity="0.6">
        <animate attributeName="r" values="6;10;14" dur="2s" repeatCount="indefinite" begin="0.7s" />
        <animate attributeName="opacity" values="0.6;0.2;0" dur="2s" repeatCount="indefinite" begin="0.7s" />
      </circle>
      <circle cx="12" cy="12" r="8" fill="none" stroke={color} strokeWidth="1" opacity="0.6">
        <animate attributeName="r" values="6;10;14" dur="2s" repeatCount="indefinite" begin="1.4s" />
        <animate attributeName="opacity" values="0.6;0.2;0" dur="2s" repeatCount="indefinite" begin="1.4s" />
      </circle>
    </svg>
  );
}