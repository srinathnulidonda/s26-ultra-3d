//src/hooks/usePhysics.js
import { useState, useEffect, useRef, useCallback } from 'react';
import { theme } from '../config/theme';

const { animation } = theme;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function usePhysics(phoneRef) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [privacy, setPrivacy] = useState(0);
  const [angle, setAngle] = useState(0);

  const hasInteracted = useRef(false);
  const timeRef = useRef(0);
  const targetRef = useRef({ rx: 0, ry: 0, priv: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, priv: 0 });
  const rafRef = useRef(null);

  const calculatePhysics = useCallback(() => {
    const target = targetRef.current;
    const current = currentRef.current;

    if (!hasInteracted.current) {
      timeRef.current += animation.idle.speed;
      const t = timeRef.current;
      target.ry = Math.sin(t) * animation.idle.rotationAmplitude.y +
                   Math.sin(t * 2.3) * 4;
      target.rx = Math.cos(t * 0.7) * animation.idle.rotationAmplitude.x +
                   Math.cos(t * 1.8) * 3;

      const dist = Math.sqrt(target.rx * target.rx + target.ry * target.ry);
      const normDist = Math.min(dist / animation.maxTilt, 1);
      target.priv = Math.pow(normDist, animation.privacyPower) * animation.privacyMax;
      setAngle(Math.round(normDist * animation.maxAngle));
    }

    current.rx = lerp(current.rx, target.rx, animation.lerpFactor.rotation);
    current.ry = lerp(current.ry, target.ry, animation.lerpFactor.rotation);
    current.priv = lerp(current.priv, target.priv, animation.lerpFactor.privacy);

    setRotation({ x: current.rx, y: current.ry });
    setPrivacy(current.priv);
    rafRef.current = requestAnimationFrame(calculatePhysics);
  }, []);

  const handleMouseMove = useCallback((e) => {
    hasInteracted.current = true;
    if (!phoneRef.current) return;

    const rect = phoneRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const maxDist = Math.min(window.innerWidth, window.innerHeight) * 0.45;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const normDist = Math.min(dist / maxDist, 1);

    const target = targetRef.current;
    target.ry = Math.max(-animation.maxTilt, Math.min(animation.maxTilt, (dx / maxDist) * animation.maxTilt));
    target.rx = Math.max(-animation.maxTilt, Math.min(animation.maxTilt, -(dy / maxDist) * animation.maxTilt));
    target.priv = Math.pow(normDist, animation.privacyPower) * animation.privacyMax;
    setAngle(Math.round(normDist * animation.maxAngle));
  }, [phoneRef]);

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { rx: 0, ry: 0, priv: 0 };
    setAngle(0);
  }, []);

  const handleTouchStart = useCallback(() => {
    hasInteracted.current = true;
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(calculatePhysics);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('touchstart', handleTouchStart);
    };
  }, [calculatePhysics, handleMouseMove, handleMouseLeave, handleTouchStart]);

  return { rotation, privacy, angle };
}

export default usePhysics;