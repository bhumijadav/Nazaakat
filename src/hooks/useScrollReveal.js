import { useEffect } from 'react';

export function useScrollReveal(selector = '.reveal', dependency = null) {
  useEffect(() => {
    const els = document.querySelectorAll(selector);
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector, dependency]);
}
