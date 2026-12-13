import {useEffect, useRef, useState} from 'react';

/**
 * Reveal-on-scroll, once. Returns [ref, phase] where phase is
 * 'idle' (before mount / no JS: content fully visible),
 * 'pending' (armed, waiting for intersection), or 'revealed'.
 * SSR-safe: browser APIs are only touched inside useEffect.
 */
export default function useInViewOnce() {
  const ref = useRef(null);
  const [phase, setPhase] = useState('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return undefined;
    }
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setPhase('revealed');
      return undefined;
    }

    setPhase('pending');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPhase('revealed');
            observer.disconnect();
          }
        });
      },
      {threshold: 0.15, rootMargin: '0px 0px -80px 0px'},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, phase];
}
