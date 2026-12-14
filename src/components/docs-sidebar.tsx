'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { localize } from '~/i18n/config';
import { cn } from '~/lib/cn';
import { Bars3Icon, ChevronDownIcon, XMarkIcon } from './ui/icons';

export type NavNode = { slug: string; title: string; hasPage: boolean; children: NavNode[] };

export function DocsSidebar({ tree }: { tree: NavNode[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile drawer on navigation & lock body scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflowY = open ? 'hidden' : '';
    return () => {
      document.body.style.overflowY = '';
    };
  }, [open]);

  return (
    <>
      <aside className="sticky top-(--header-height) hidden h-[calc(100vh-var(--header-height))] w-72 shrink-0 overflow-y-auto border-r border-gray-50 py-8 pr-4 lg:block dark:border-dark-800">
        <Tree nodes={tree} level={0} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col gap-4 overflow-y-auto bg-background p-5 animate-in fade-in slide-in-from-bottom-8 duration-300 lg:hidden">
          <div className="text-2xl font-bold">{t.common.tableOfContents}</div>
          <Tree nodes={tree} level={0} />
        </div>
      )}

      <button
        type="button"
        aria-label={t.common.tableOfContents}
        onClick={() => setOpen(!open)}
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-black/30 dark:shadow-white/10 transition-transform active:scale-95 lg:hidden"
      >
        <span key={String(open)} className="animate-in spin-in-90 fade-in duration-300">
          {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
        </span>
      </button>
    </>
  );
}

function Tree({ nodes, level }: { nodes: NavNode[]; level: number }) {
  return (
    <div className={cn('flex w-full flex-col gap-1', level > 0 && 'ml-3 border-l border-gray-100 pl-3 dark:border-dark-800')}>
      {nodes.map((node) => (
        <Node key={node.slug} node={node} level={level} />
      ))}
    </div>
  );
}

function Node({ node, level }: { node: NavNode; level: number }) {
  const { locale } = useI18n();
  const pathname = usePathname().replace(/\/$/, '');
  const href = localize(locale, `/docs/${node.slug}`);
  const active = pathname === href;
  const inSection = pathname.startsWith(`${href}/`);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (active || inSection) setCollapsed(false);
  }, [active, inSection]);

  const hasChildren = node.children.length > 0;
  const className = cn(
    'group flex h-8 items-center justify-between gap-2 rounded-md px-3 text-sm leading-none transition-colors',
    active
      ? 'bg-gray-100 text-foreground dark:bg-dark-800'
      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-dark-800/40 dark:hover:text-white',
    level === 0 ? 'font-semibold' : 'font-normal',
  );

  return (
    <>
      <div className={className}>
        {node.hasPage ? (
          <Link href={href} className="flex h-full grow items-center truncate">
            {node.title}
          </Link>
        ) : (
          <button type="button" onClick={() => setCollapsed(!collapsed)} className="flex h-full grow cursor-pointer items-center truncate">
            {node.title}
          </button>
        )}
        {hasChildren && (
          <button
            type="button"
            aria-label="Toggle section"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className="cursor-pointer p-1"
          >
            <ChevronDownIcon className={cn('h-3.5 w-3.5 transition-transform duration-300', collapsed && '-rotate-90')} />
          </button>
        )}
      </div>
      {hasChildren && !collapsed && (
        <div className="animate-in fade-in slide-in-from-top-1 duration-200">
          <Tree nodes={node.children} level={level + 1} />
        </div>
      )}
    </>
  );
}
