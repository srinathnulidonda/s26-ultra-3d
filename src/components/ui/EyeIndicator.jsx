// src/components/ui/EyeIndicator.jsx
import React from 'react';
import { theme } from '../../config/theme';

export function EyeIndicator({ privacy = 0 }) {
  const lidClose = Math.min(privacy * 1.2, 1);
  const pupilOpacity = 1 - lidClose;
  const size = 28;

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ flexShrink: 0 }}>
      <ellipse
        cx="14"
        cy="14"
        rx="11"
        ry={7 - lidClose * 5.5}
        stroke={privacy > 0.5 ? theme.colors.accent : theme.colors.text.muted}
        strokeWidth="1.5"
        fill="none"
        style={{ transition: 'all 0.2s ease' }}
      />
      <circle
        cx="14"
        cy="14"
        r={3.2 - lidClose * 2}
        fill={privacy > 0.5 ? theme.colors.accent : theme.colors.text.muted}
        opacity={pupilOpacity}
        style={{ transition: 'all 0.2s ease' }}
      />
      {lidClose > 0.7 && (
        <line
          x1="3"
          y1="14"
          x2="25"
          y2="14"
          stroke={theme.colors.accent}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity={Math.min((lidClose - 0.7) * 3.3, 1)}
          style={{ transition: 'opacity 0.2s ease' }}
        />
      )}
    </svg>
  );
}

export default EyeIndicator;