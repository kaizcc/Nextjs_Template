'use client';

import Link from 'next/link';
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { cn } from '~/lib/cn';

type State = 'closed' | 'open' | 'closing';
const DropdownContext = createContext<() => void>(() => {});

/**
 * Minimal accessible dropdown (replaces Radix): click / Esc / outside-click,
 * with the same zoom + slide enter/exit animations.
 */
export function Dropdown({
  trigger,
  label,
  align = 'end',
  triggerClassName,
  contentClassName,
  children,
}: React.PropsWithChildren<{
  trigger: React.ReactNode;
  label: string;
  align?: 'start' | 'end';
  triggerClassName?: string;
  contentClassName?: string;
}>) {
  const [state, setState] = useState<State>('closed');
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  const close = useCallback(() => setState((s) => (s === 'open' ? 'closing' : s)), []);

  useEffect(() => {
    if (state !== 'open') return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [state, close]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={state === 'open'}
        aria-controls={id}
        className={triggerClassName}
        onClick={() => setState(state === 'open' ? 'closing' : 'open')}
      >
        {trigger}
      </button>

      {state !== 'closed' && (
        <div
          id={id}
          role="menu"
          data-state={state}
          onAnimationEnd={() => state === 'closing' && setState('closed')}
          className={cn(
            'absolute z-50 min-w-[10rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-sm',
            'dark:shadow-2xl dark:shadow-black',
            'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
            'data-[state=closing]:animate-out data-[state=closing]:fade-out-0 data-[state=closing]:zoom-out-95',
            'top-full mt-2 data-[state=open]:slide-in-from-top-2',
            align === 'end' ? 'right-0 origin-top-right' : 'left-0 origin-top-left',
            contentClassName,
          )}
        >
          <DropdownContext.Provider value={close}>{children}</DropdownContext.Provider>
        </div>
      )}
    </div>
  );
}

const itemClassName =
  'relative flex w-full cursor-pointer items-center gap-2.5 rounded-sm px-2 py-1.5 text-left text-sm outline-none transition-colors hover:bg-accent focus-visible:bg-accent';

export function DropdownItem({
  href,
  onSelect,
  active,
  children,
}: React.PropsWithChildren<{ href?: string; onSelect?: () => void; active?: boolean }>) {
  const close = useContext(DropdownContext);
  const className = cn(itemClassName, active && 'bg-accent/60 font-medium text-foreground');

  if (href) {
    return (
      <Link role="menuitem" href={href} className={className} onClick={close}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      role="menuitem"
      className={className}
      onClick={() => {
        onSelect?.();
        close();
      }}
    >
      {children}
    </button>
  );
}

export function DropdownLabel({ children }: React.PropsWithChildren) {
  return <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">{children}</div>;
}

export function DropdownSeparator() {
  return <div className="-mx-1 my-1 h-px bg-muted" />;
}
