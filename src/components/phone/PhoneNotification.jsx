// src/components/phone/PhoneNotification.jsx
import React from 'react';
import { theme } from '../../config/theme';

export function PhoneNotification({ privacyOpacity = 0 }) {
  return (
    <div style={{
      margin: theme.spacing.notification.margin,
      background: theme.colors.notification.background,
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderRadius: theme.radius.notification,
      padding: theme.spacing.notification.padding,
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: '#000',
        opacity: privacyOpacity,
        zIndex: 15,
        borderRadius: theme.radius.notification,
        pointerEvents: 'none'
      }} />

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        marginBottom: '5px'
      }}>
        <div style={{
          width: '18px',
          height: '18px',
          borderRadius: theme.radius.notifIcon,
          background: theme.colors.notification.icon,
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0
        }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(255,255,255,0.9)">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
          </svg>
        </div>
        <span style={{ fontSize: '0.5rem', color: theme.colors.notification.app }}>Messages</span>
        <span style={{ fontSize: '0.46rem', color: theme.colors.notification.time, marginLeft: 'auto' }}>now</span>
      </div>

      <div style={{
        display: 'block',
        fontSize: '0.6rem',
        fontWeight: 600,
        color: theme.colors.notification.title,
        marginBottom: '2px'
      }}>Mom</div>

      <div style={{
        fontSize: '0.52rem',
        color: theme.colors.notification.body,
        lineHeight: 1.45
      }}>
        Hope you're having a great day! Love you ❤️
      </div>
    </div>
  );
}

export default PhoneNotification;