//src/config/theme.js
export const theme = {
  colors: {
    background: '#000000',

    text: {
      primary: '#ffffff',
      secondary: 'rgba(255,255,255,0.6)',
      muted: 'rgba(255,255,255,0.35)',
      hint: 'rgba(255,255,255,0.18)',
      ref: 'rgba(255,255,255,0.08)'
    },

    accent: '#00e5ff',
    accentAlt: '#a855f7',
    accentSoft: 'rgba(0,229,255,0.10)',
    accentSoftAlt: 'rgba(168,85,247,0.10)',

    phone: {
      body: {
        gradient: 'linear-gradient(160deg, #28283a, #18182a, #222234)',
        edge: 'linear-gradient(180deg, #2e2e40, #1c1c2e, #26263a)',
        bezel: 'linear-gradient(160deg, #1c1c2a, #111120, #181828)',
        inner: '#0a0a0a',
        button: '#38384a',
        buttonShadow: '#141426',
        cornerBorder: '#28283a'
      },
      screen: {
        background: '#080808',
        camera: '#040404'
      },
      glow: {
        low:  '0 0 60px rgba(0,229,255,0.06), 0 0 120px rgba(0,229,255,0.03)',
        mid:  '0 0 60px rgba(245,158,11,0.09), 0 0 120px rgba(245,158,11,0.04)',
        high: '0 0 60px rgba(239,68,68,0.11), 0 0 120px rgba(239,68,68,0.05)'
      }
    },

    notification: {
      background: 'rgba(16,14,24,0.84)',
      border: 'rgba(255,255,255,0.06)',
      icon: '#3b82f6',
      title: 'rgba(255,255,255,0.92)',
      app: 'rgba(255,255,255,0.4)',
      time: 'rgba(255,255,255,0.22)',
      body: 'rgba(255,255,255,0.50)'
    },

    dock: {
      background: 'rgba(0,0,0,0.38)',
      border: 'rgba(255,255,255,0.04)',
      phone:   'linear-gradient(145deg, #34d058, #22a847)',
      message: 'linear-gradient(145deg, #5b7cf7, #3b5ce4)',
      browser: 'linear-gradient(145deg, #ea4335, #dd3327)',
      camera:  'linear-gradient(145deg, #f5a623, #e8931a)'
    },

    statusBar: {
      text: 'rgba(255,255,255,0.92)',
      icon: 'rgba(255,255,255,0.90)'
    },

    panel: {
      background: 'rgba(255,255,255,0.02)',
      backgroundSolid: 'rgba(8,8,16,0.88)',
      border: 'rgba(255,255,255,0.06)',
      borderGlow: 'rgba(0,229,255,0.18)',
      toggle: {
        background: 'rgba(255,255,255,0.04)',
        border: 'rgba(255,255,255,0.06)',
        active: 'rgba(0,229,255,0.10)',
        activeBorder: 'rgba(0,229,255,0.30)',
        activeShadow: '0 0 24px rgba(0,229,255,0.08)',
        activeText: '#00e5ff'
      },
      divider: 'rgba(255,255,255,0.05)'
    },

    privacyMeter: {
      track: 'rgba(255,255,255,0.06)',
      fill: {
        low:  '#00e5ff',
        mid:  '#f59e0b',
        high: '#ef4444'
      }
    },

    status: {
      visible:   { bg: 'rgba(34,197,94,0.08)',  text: '#4ade80', border: 'rgba(34,197,94,0.18)'  },
      partial:   { bg: 'rgba(245,158,11,0.08)', text: '#fbbf24', border: 'rgba(245,158,11,0.18)' },
      protected: { bg: 'rgba(0,229,255,0.08)',  text: '#00e5ff', border: 'rgba(0,229,255,0.18)'  }
    }
  },

  fonts: {
    primary: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace"
  },

  radius: {
    phone: '30px',
    phoneInner: '27px',
    screen: '24px',
    notification: '18px',
    dock: '20px',
    dockIcon: '11px',
    toggle: '10px',
    notifIcon: '5px',
    panel: '24px',
    meter: '6px',
    badge: '8px'
  },

  spacing: {
    scene: '4.5rem',
    sceneMobile: '1.8rem',
    panel: '1.15rem',
    statusBar: { padding: '4px 16px 0', height: '28px' },
    notification: { margin: '38px 9px 0', padding: '12px 14px' },
    dock: { padding: '8px 14px', gap: '12px', bottom: '16px' }
  },

  shadows: {
    phone: '0 30px 90px rgba(0,0,0,0.55), 0 0 1px rgba(255,255,255,0.04)',
    panel: '0 12px 48px rgba(0,0,0,0.4), 0 0 1px rgba(255,255,255,0.04)',
    modeBtn: '0 1px 4px rgba(0,0,0,0.4)'
  },

  sizes: {
    phone: { width: 256, height: 537, depth: 16, mobileWidth: 224, mobileHeight: 469 },
    dockIcon: 38,
    homeBar: { width: 88, height: 3.5 },
    camera: 11
  },

  animation: {
    lerpFactor: { rotation: 0.08, privacy: 0.1 },
    idle: { speed: 0.015, rotationAmplitude: { x: 15, y: 25 } },
    maxTilt: 40,
    maxAngle: 85,
    privacyPower: 1.3,
    privacyMax: 0.95
  },

  breakpoints: { mobile: 640 }
};

export default theme;