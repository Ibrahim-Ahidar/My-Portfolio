import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

/**
 * Adds a `.is-visible` class when the element enters the viewport once.
 * Respects prefers-reduced-motion.
 */
export function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const visible = seen || reducedMotion;

  useEffect(() => {
    if (visible) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible, className: visible ? 'reveal is-visible' : 'reveal' };
}
