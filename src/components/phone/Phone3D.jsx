// src/components/phone/Phone3D.jsx
import React, { forwardRef, useEffect, useState } from 'react';
import { theme } from '../../config/theme';
import PhoneScreen from './PhoneScreen';

const { sizes, colors, radius, shadows } = theme;

const edgeStyles = {
  base: { position: 'absolute', background: colors.phone.body.edge },
  right: {
    top: '30px', bottom: '30px', right: 0,
    width: `${sizes.phone.depth}px`,
    transformOrigin: 'right center',
    transform: 'rotateY(-90deg)'
  },
  left: {
    top: '30px', bottom: '30px', left: 0,
    width: `${sizes.phone.depth}px`,
    transformOrigin: 'left center',
    transform: 'rotateY(90deg)'
  },
  top: {
    left: '30px', right: '30px', top: 0,
    height: `${sizes.phone.depth}px`,
    transformOrigin: 'center top',
    transform: 'rotateX(-90deg)',
    background: 'linear-gradient(90deg, #2a2a3a, #22223a, #2e2e40)'
  },
  bottom: {
    left: '30px', right: '30px', bottom: 0,
    height: `${sizes.phone.depth}px`,
    transformOrigin: 'center bottom',
    transform: 'rotateX(90deg)',
    background: 'linear-gradient(90deg, #262638, #1e1e30, #28283c)'
  }
};

/* ── button base style ──────────────── */
const btnBase = {
  position: 'absolute',
  left: '2px',
  right: '2px',
  borderRadius: '2px',
  transform: 'translateZ(1px)'
};

/* ── volume rocker (single long button) ── */
const volumeRocker = {
  ...btnBase,
  top: '82px',
  height: '52px',
  background: `linear-gradient(180deg, 
    ${colors.phone.body.button} 0%, 
    ${colors.phone.body.button}dd 40%, 
    ${colors.phone.body.button}cc 60%, 
    ${colors.phone.body.button} 100%)`,
  boxShadow: `
    0 0 0 0.5px ${colors.phone.body.buttonShadow},
    inset 0 1px 0 rgba(255,255,255,0.06),
    inset 0 -1px 0 rgba(0,0,0,0.15),
    0 1px 3px rgba(0,0,0,0.3)
  `,
  borderRadius: '2.5px'
};

/* ── power button (smaller, below volume) ── */
const powerButton = {
  ...btnBase,
  top: '142px',
  height: '28px',
  background: `linear-gradient(180deg, 
    ${colors.phone.body.button} 0%, 
    ${colors.phone.body.button}dd 50%, 
    ${colors.phone.body.button} 100%)`,
  boxShadow: `
    0 0 0 0.5px ${colors.phone.body.buttonShadow},
    inset 0 1px 0 rgba(255,255,255,0.06),
    inset 0 -1px 0 rgba(0,0,0,0.15),
    0 1px 3px rgba(0,0,0,0.3)
  `,
  borderRadius: '2.5px'
};

/* ── corner depth layers ────────────── */
const cPos = {
  tl: { top: 0, left: 0, borderRadius: '30px 0 0 0' },
  tr: { top: 0, right: 0, borderRadius: '0 30px 0 0' },
  bl: { bottom: 0, left: 0, borderRadius: '0 0 0 30px' },
  br: { bottom: 0, right: 0, borderRadius: '0 0 30px 0' }
};

const cBorder = {
  tl: { borderTop: `2px solid ${colors.phone.body.cornerBorder}`, borderLeft: `2px solid ${colors.phone.body.cornerBorder}` },
  tr: { borderTop: `2px solid ${colors.phone.body.cornerBorder}`, borderRight: `2px solid ${colors.phone.body.cornerBorder}` },
  bl: { borderBottom: `2px solid ${colors.phone.body.cornerBorder}`, borderLeft: `2px solid ${colors.phone.body.cornerBorder}` },
  br: { borderBottom: `2px solid ${colors.phone.body.cornerBorder}`, borderRight: `2px solid ${colors.phone.body.cornerBorder}` }
};

function CornerLayers({ position }) {
  return (
    <div style={{
      position: 'absolute', width: 30, height: 30,
      transformStyle: 'preserve-3d', ...cPos[position]
    }}>
      {Array.from({ length: 16 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          transform: `translateZ(-${i + 1}px)`,
          borderRadius: cPos[position].borderRadius,
          ...cBorder[position]
        }} />
      ))}
    </div>
  );
}

export const Phone3D = forwardRef(function Phone3D({ rotation, mode, privacy }, ref) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth <= theme.breakpoints.mobile);
    fn();
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  const w = isMobile ? sizes.phone.mobileWidth : sizes.phone.width;
  const h = isMobile ? sizes.phone.mobileHeight : sizes.phone.height;

  let glow = colors.phone.glow.low;
  if (privacy > 0.65) glow = colors.phone.glow.high;
  else if (privacy > 0.35) glow = colors.phone.glow.mid;

  return (
    <div
      ref={ref}
      style={{
        width: w, height: h,
        position: 'relative',
        transformStyle: 'preserve-3d',
        borderRadius: radius.phone,
        boxShadow: `${shadows.phone}, ${glow}`,
        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        animation: 'fadeIn 0.7s ease-out',
        transition: 'box-shadow 0.8s ease'
      }}
    >
      {/* back face */}
      <div style={{
        position: 'absolute', inset: 0,
        background: colors.phone.body.gradient,
        borderRadius: radius.phone,
        transform: `translateZ(-${sizes.phone.depth}px)`
      }} />

      {/* ── RIGHT EDGE — volume rocker + power button ── */}
      <div style={{ ...edgeStyles.base, ...edgeStyles.right }}>
        {/* volume rocker — single long button, upper position */}
        <div style={volumeRocker}>
          {/* subtle center divider line (visual only, single piece) */}
          <div style={{
            position: 'absolute',
            left: '3px', right: '3px',
            top: '50%', transform: 'translateY(-50%)',
            height: '0.5px',
            background: 'rgba(255,255,255,0.04)'
          }} />
        </div>

        {/* power button — shorter, below volume with ~8px gap */}
        <div style={powerButton} />
      </div>

      {/* ── LEFT EDGE — completely clean, no buttons ── */}
      <div style={{ ...edgeStyles.base, ...edgeStyles.left }} />

      {/* top edge */}
      <div style={{ ...edgeStyles.base, ...edgeStyles.top }} />

      {/* bottom edge — USB port + speaker grille */}
      <div style={{ ...edgeStyles.base, ...edgeStyles.bottom }}>
        {/* USB-C port */}
        <div style={{
          position: 'absolute', left: '50%', top: '50%',
          transform: 'translate(-50%,-50%) translateZ(-1px)',
          width: 20, height: 7, background: '#1a1a2a',
          borderRadius: 3.5,
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.7), inset 0 -0.5px 1px rgba(0,0,0,0.3)'
        }} />
        {/* speaker grille dots */}
        <div style={{
          position: 'absolute', left: '50%', top: '50%',
          transform: 'translate(calc(-50% + 22px), -50%)',
          width: 2, height: 2, background: '#2a2a3a', borderRadius: '50%',
          boxShadow: '4px 0 0 #2a2a3a, 8px 0 0 #2a2a3a, -44px 0 0 #2a2a3a, -48px 0 0 #2a2a3a, -52px 0 0 #2a2a3a'
        }} />
      </div>

      {/* corner depth layers */}
      {Object.keys(cPos).map(p => <CornerLayers key={p} position={p} />)}

      {/* bezel → screen */}
      <div style={{
        width: '100%', height: '100%',
        background: colors.phone.body.bezel,
        borderRadius: radius.phone,
        padding: 3, position: 'relative',
        transform: 'translateZ(1px)'
      }}>
        <div style={{
          width: '100%', height: '100%',
          background: colors.phone.body.inner,
          borderRadius: radius.phoneInner,
          padding: 3
        }}>
          <PhoneScreen mode={mode} privacy={privacy} />
        </div>
      </div>
    </div>
  );
});

export default Phone3D;