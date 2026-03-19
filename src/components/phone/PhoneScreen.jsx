// src/components/phone/PhoneScreen.jsx
import React from 'react';
import { theme } from '../../config/theme';
import PhoneNotification from './PhoneNotification';

const dockIcons = [
  {
    id: 'phone',
    background: theme.colors.dock.phone,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.92)"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>
  },
  {
    id: 'message',
    background: theme.colors.dock.message,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.92)"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
  },
  {
    id: 'browser',
    background: theme.colors.dock.browser,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.92)" strokeWidth="1.8" fill="none"/><circle cx="12" cy="12" r="4" fill="rgba(255,255,255,0.92)"/></svg>
  },
  {
    id: 'camera',
    background: theme.colors.dock.camera,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.92)"><path d="M12 15.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z"/><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9z" fill="none" stroke="rgba(255,255,255,0.92)" strokeWidth="1.5"/></svg>
  }
];

export function PhoneScreen({ mode = 'full', privacy = 0 }) {
  const screenPrivacy = mode === 'full' ? privacy : 0;
  const notifPrivacy = mode === 'notif' ? privacy : 0;

  return (
    <div style={{
      width: '100%',
      height: '100%',
      borderRadius: theme.radius.screen,
      overflow: 'hidden',
      position: 'relative',
      background: theme.colors.phone.screen.background,
      WebkitMaskImage: '-webkit-radial-gradient(white, black)'
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: '#000',
        opacity: screenPrivacy,
        zIndex: 20,
        pointerEvents: 'none',
        borderRadius: 'inherit'
      }} />

      <div style={{
        position: 'absolute',
        top: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: `${theme.sizes.camera}px`,
        height: `${theme.sizes.camera}px`,
        borderRadius: '50%',
        background: theme.colors.phone.screen.camera,
        zIndex: 30,
        boxShadow: 'inset 0 0 2px rgba(30,30,60,0.6), 0 0 0 0.5px rgba(255,255,255,0.04)'
      }} />

      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        borderRadius: 'inherit',
        background: `
          radial-gradient(ellipse 55% 45% at 60% 35%, rgba(100,210,200,0.9), transparent 70%),
          radial-gradient(ellipse 50% 55% at 35% 60%, rgba(80,190,180,0.7), transparent 65%),
          radial-gradient(ellipse 40% 30% at 50% 50%, rgba(140,220,210,0.5), transparent),
          linear-gradient(155deg, #1a6b6a 0%, #2a9a98 25%, #48c4b8 45%, #3aada5 55%, #1a7a78 75%, #155858 100%)
        `
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/assets/wallpapers/luffy.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 1,
          borderRadius: 'inherit'
        }} />
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.statusBar.padding,
        position: 'relative',
        zIndex: 10,
        height: theme.spacing.statusBar.height
      }}>
        <span style={{
          fontSize: '0.62rem',
          fontWeight: 600,
          color: theme.colors.statusBar.text
        }}>12:45</span>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <rect x="0" y="7" width="2.5" height="3" rx="0.5" fill={theme.colors.statusBar.icon} />
            <rect x="3.8" y="5" width="2.5" height="5" rx="0.5" fill={theme.colors.statusBar.icon} />
            <rect x="7.6" y="2.5" width="2.5" height="7.5" rx="0.5" fill={theme.colors.statusBar.icon} />
            <rect x="11.4" y="0" width="2.5" height="10" rx="0.5" fill={theme.colors.statusBar.icon} />
          </svg>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <circle cx="6" cy="9" r="1" fill={theme.colors.statusBar.icon} />
            <path d="M3.5 6.8a4.2 4.2 0 015 0" stroke={theme.colors.statusBar.icon} strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M1.5 4.5a7 7 0 019 0" stroke={theme.colors.statusBar.icon} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          </svg>
          <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
            <rect x="0.5" y="0.5" width="16" height="9" rx="2" stroke="rgba(255,255,255,0.85)" strokeWidth="1" />
            <rect x="2" y="2" width="13" height="6" rx="1" fill="rgba(255,255,255,0.85)" />
            <rect x="17" y="3" width="2" height="4" rx="0.8" fill="rgba(255,255,255,0.85)" />
          </svg>
        </div>
      </div>

      <PhoneNotification privacyOpacity={notifPrivacy} />

      <div style={{
        position: 'absolute',
        bottom: theme.spacing.dock.bottom,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: theme.spacing.dock.gap,
        zIndex: 10,
        background: theme.colors.dock.background,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderRadius: theme.radius.dock,
        padding: theme.spacing.dock.padding
      }}>
        {dockIcons.map((item) => (
          <div
            key={item.id}
            style={{
              width: `${theme.sizes.dockIcon}px`,
              height: `${theme.sizes.dockIcon}px`,
              borderRadius: theme.radius.dockIcon,
              display: 'grid',
              placeItems: 'center',
              background: item.background,
              border: 'none',
              cursor: 'pointer'
            }}
            aria-label={item.id}
          >
            {item.icon}
          </div>
        ))}
      </div>

      <div style={{
        position: 'absolute',
        bottom: '5px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: `${theme.sizes.homeBar.width}px`,
        height: `${theme.sizes.homeBar.height}px`,
        background: 'rgba(255,255,255,0.35)',
        borderRadius: '2px',
        zIndex: 10
      }} />
    </div>
  );
}

export default PhoneScreen;