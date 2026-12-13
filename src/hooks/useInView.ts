import { useEffect, useRef, useState } from 'react';

export function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (typeof IntersectionObserver === 'undefined' || !node) {
      setIsVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin: '0px 0px -5% 0px' }
    );

    observer.observe(node);

    const fallback = window.setTimeout(() => setIsVisible(true), 1500);

    return () => {
      observer.unobserve(node);
      window.clearTimeout(fallback);
    };
  }, [threshold]);

  return { ref, isVisible };
}
