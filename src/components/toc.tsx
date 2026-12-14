'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { cn } from '~/lib/cn';
import type { TocItem } from '~/lib/content';

/** "On this page" outline with scroll-spy highlighting (VitePress style). */
export function Toc({ items }: { items: TocItem[] }) {
  const { t } = useI18n();
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const offset = 120;
      let current: string | undefined = headings[0]?.id;
      for (const h of headings) if (h.getBoundingClientRect().top - offset <= 0) current = h.id;
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = headings.at(-1)?.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  if (!items.length) return null;

  return (
    <nav className="flex flex-col gap-3 text-sm">
      <p className="font-semibold">{t.common.onThisPage}</p>
      <ul className="flex flex-col gap-2 border-l border-gray-100 dark:border-dark-800">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                '-ml-px block border-l-2 py-0.5 transition-colors',
                item.depth === 3 ? 'pl-7' : 'pl-4',
                active === item.id
                  ? 'border-foreground font-medium text-foreground'
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
