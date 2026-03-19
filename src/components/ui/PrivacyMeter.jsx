// src/components/ui/PrivacyMeter.jsx
import React from 'react';
import { theme } from '../../config/theme';

export function PrivacyMeter({ value = 0 }) {
  const pct = Math.min(value, 1) * 100;
  const { low, mid, high } = theme.colors.privacyMeter.fill;

  let color = low;
  if (value > 0.65) color = high;
  else if (value > 0.35) color = mid;

  return (
    <div style={{
      width: '100%',
      height: '5px',
      background: theme.colors.privacyMeter.track,
      borderRadius: theme.radius.meter,
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: `${pct}%`,
        background: color,
        borderRadius: theme.radius.meter,
        transition: 'width 0.15s ease-out, background 0.4s ease',
        boxShadow: value > 0.1 ? `0 0 10px ${color}40` : 'none'
      }} />
    </div>
  );
}

export default PrivacyMeter;