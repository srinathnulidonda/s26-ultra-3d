//src/App.jsx
import React, { useRef, useState, useEffect } from 'react';
import { theme } from './config/theme';
import { usePhysics } from './hooks/usePhysics';
import { Phone3D } from './components/phone/Phone3D';
import { PrivacyMeter } from './components/ui/PrivacyMeter';
import { EyeIndicator } from './components/ui/EyeIndicator';

function getStatus(p) {
  if (p > 0.6) return { label: 'Protected', key: 'protected' };
  if (p > 0.2) return { label: 'Partial', key: 'partial' };
  return { label: 'Visible', key: 'visible' };
}

function privacyColor(p) {
  const { low, mid, high } = theme.colors.privacyMeter.fill;
  if (p > 0.65) return high;
  if (p > 0.35) return mid;
  return low;
}

const statusIcons = {
  protected: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" fill="currentColor" opacity="0.9" />
    </svg>
  ),
  partial: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" fill="currentColor" opacity="0.9" />
    </svg>
  ),
  visible: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor" opacity="0.9" />
    </svg>
  )
};

function Orb({ size, color, top, left, delay = 0 }) {
  return (
    <div style={{
      position: 'fixed', width: size, height: size,
      borderRadius: '50%', background: color,
      filter: `blur(${parseInt(size) * 0.55}px)`,
      top, left,
      animation: `orbDrift ${14 + delay * 2}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      pointerEvents: 'none', zIndex: 0
    }} />
  );
}

const Divider = () => (
  <div style={{ width: '100%', height: '1px', background: theme.colors.panel.divider }} />
);

function App() {
  const phoneRef = useRef(null);
  const [mode, setMode] = useState('full');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= theme.breakpoints.mobile);
  const { rotation, privacy, angle } = usePhysics(phoneRef);

  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth <= theme.breakpoints.mobile);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  const pct = Math.round(privacy * 100);
  const status = getStatus(privacy);
  const sc = theme.colors.status[status.key];
  const pc = privacyColor(privacy);
  const features = ['AI-Powered', 'Auto-adjust', 'Encrypted'];

  return (
    <>
      <Orb size="340px" color="rgba(0,229,255,0.035)" top="8%" left="4%" delay={0} />
      <Orb size="280px" color="rgba(168,85,247,0.028)" top="55%" left="78%" delay={3} />
      <Orb size="220px" color="rgba(0,100,255,0.025)" top="78%" left="18%" delay={5} />

      <div style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: isMobile ? '2rem 1rem' : '2rem',
        position: 'relative', zIndex: 1
      }}>
        <div style={{
          perspective: '1000px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: isMobile ? theme.spacing.sceneMobile : theme.spacing.scene,
          flexDirection: isMobile ? 'column' : 'row'
        }}>
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '0.6rem',
            animation: 'fadeIn 0.7s ease-out'
          }}>
            <Phone3D ref={phoneRef} rotation={rotation} mode={mode} privacy={privacy} />

            {/* ground glow */}
            <div style={{
              width: '60%', height: 14,
              background: `radial-gradient(ellipse, ${pc}14, transparent 70%)`,
              filter: 'blur(6px)', marginTop: -10,
              transition: 'background 0.6s ease'
            }} />
          </div>

          {/* ── panel ── */}
          <div style={{
            borderRadius: theme.radius.panel,
            padding: '1px',
            background: `linear-gradient(140deg,
              rgba(0,229,255,0.22),
              rgba(168,85,247,0.12) 50%,
              rgba(255,255,255,0.04))`,
            animation: 'fadeIn 0.8s ease-out 0.2s both'
          }}>
            <div style={{
              display: 'flex', flexDirection: 'column',
              gap: theme.spacing.panel,
              width: isMobile ? 290 : 250,
              textAlign: isMobile ? 'center' : 'left',
              alignItems: isMobile ? 'center' : 'flex-start',
              background: theme.colors.panel.backgroundSolid,
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              borderRadius: `calc(${theme.radius.panel} - 1px)`,
              padding: '1.6rem',
              boxShadow: theme.shadows.panel
            }}>
              {/* header */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.55rem',
                  justifyContent: isMobile ? 'center' : 'flex-start'
                }}>
                  <div style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: privacy > 0.5 ? theme.colors.accent : 'rgba(255,255,255,0.15)',
                    boxShadow: privacy > 0.5
                      ? `0 0 8px ${theme.colors.accent}, 0 0 20px ${theme.colors.accent}50`
                      : 'none',
                    transition: 'all 0.4s ease',
                    animation: privacy > 0.5 ? 'pulse 2s ease-in-out infinite' : 'none'
                  }} />
                  <span style={{
                    fontSize: '1.15rem', fontWeight: 700,
                    letterSpacing: '-0.04em', color: theme.colors.text.primary
                  }}>Privacy Display</span>
                </div>
                <span style={{
                  fontSize: '0.56rem', fontFamily: theme.fonts.mono,
                  color: theme.colors.text.muted, letterSpacing: '0.12em',
                  textTransform: 'uppercase'
                }}>Galaxy S26 Ultra</span>
              </div>

              <Divider />

              {/* mode toggle */}
              <div style={{
                display: 'flex',
                background: theme.colors.panel.toggle.background,
                borderRadius: theme.radius.toggle,
                border: `1px solid ${theme.colors.panel.toggle.border}`,
                width: '100%', overflow: 'hidden'
              }}>
                {['full', 'notif'].map(m => (
                  <button key={m} onClick={() => setMode(m)} style={{
                    flex: 1, padding: '0.6rem 0.5rem',
                    fontFamily: theme.fonts.mono, fontSize: '0.52rem',
                    fontWeight: mode === m ? 600 : 400,
                    background: mode === m ? theme.colors.panel.toggle.active : 'transparent',
                    color: mode === m ? theme.colors.panel.toggle.activeText : theme.colors.text.muted,
                    border: mode === m
                      ? `1px solid ${theme.colors.panel.toggle.activeBorder}`
                      : '1px solid transparent',
                    cursor: 'pointer', transition: 'all 0.3s ease',
                    textAlign: 'center', whiteSpace: 'nowrap',
                    boxShadow: mode === m ? theme.colors.panel.toggle.activeShadow : 'none',
                    borderRadius: theme.radius.toggle, letterSpacing: '0.04em'
                  }}>
                    {m === 'full' ? 'Full Screen' : 'Notification'}
                  </button>
                ))}
              </div>

              <Divider />

              {/* privacy level */}
              <div style={{ width: '100%' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'baseline', marginBottom: '0.65rem'
                }}>
                  <span style={{
                    fontFamily: theme.fonts.mono, fontSize: '0.54rem',
                    color: theme.colors.text.secondary,
                    letterSpacing: '0.06em', textTransform: 'uppercase'
                  }}>Privacy Level</span>
                  <span style={{
                    fontFamily: theme.fonts.mono, fontSize: '1.5rem',
                    fontWeight: 800, color: pc,
                    letterSpacing: '-0.04em', transition: 'color 0.4s ease',
                    textShadow: `0 0 24px ${pc}35`
                  }}>
                    {pct}<span style={{ fontSize: '0.7rem', opacity: 0.6 }}>%</span>
                  </span>
                </div>
                <PrivacyMeter value={privacy} />
              </div>

              {/* viewing angle */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                width: '100%', padding: '0.7rem 0.8rem',
                background: privacy > 0.5 ? theme.colors.accentSoft : 'rgba(255,255,255,0.02)',
                borderRadius: '14px',
                border: `1px solid ${privacy > 0.5 ? 'rgba(0,229,255,0.12)' : 'rgba(255,255,255,0.04)'}`,
                transition: 'all 0.4s ease'
              }}>
                <EyeIndicator privacy={privacy} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: theme.fonts.mono, fontSize: '0.50rem',
                    color: theme.colors.text.muted, marginBottom: '0.15rem',
                    textTransform: 'uppercase', letterSpacing: '0.06em'
                  }}>Viewing angle</div>
                  <div style={{
                    fontSize: '1.05rem', fontWeight: 700,
                    color: theme.colors.text.primary, letterSpacing: '-0.03em'
                  }}>{angle}°</div>
                </div>
              </div>

              {/* status badge */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.55rem 0.8rem', borderRadius: '12px',
                background: sc.bg, border: `1px solid ${sc.border}`,
                width: '100%', transition: 'all 0.4s ease', color: sc.text
              }}>
                {statusIcons[status.key]}
                <span style={{
                  fontFamily: theme.fonts.mono, fontSize: '0.54rem',
                  fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase'
                }}>{status.label}</span>
              </div>

              <Divider />

              {/* feature tags */}
              <div style={{
                display: 'flex', gap: '0.35rem', flexWrap: 'wrap',
                justifyContent: isMobile ? 'center' : 'flex-start'
              }}>
                {features.map(f => (
                  <span key={f} style={{
                    fontSize: '0.46rem', padding: '0.28rem 0.6rem',
                    borderRadius: theme.radius.badge,
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.055)',
                    color: theme.colors.text.muted,
                    fontFamily: theme.fonts.mono, letterSpacing: '0.02em'
                  }}>{f}</span>
                ))}
              </div>

              {/* tip */}
              <div style={{
                fontSize: '0.48rem', color: theme.colors.text.hint,
                fontFamily: theme.fonts.mono, lineHeight: 1.8, letterSpacing: '0.02em'
              }}>
                {isMobile
                  ? '↻  Phone auto-animates on mobile'
                  : '⎋  Move cursor to change viewing angle'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;