'use client';

import { useEffect, useRef } from 'react';
import { cn } from '~/lib/cn';

/** Fades + slides children in once they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: React.PropsWithChildren<{ className?: string; delay?: number }>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute('data-shown', '');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ animationDelay: `${delay}ms` }}
      className={cn(
        'data-shown:animate-in data-shown:fade-in data-shown:slide-in-from-bottom-8 data-shown:duration-700 data-shown:fill-mode-both',
        className,
      )}
    >
      {children}
    </div>
  );
}
