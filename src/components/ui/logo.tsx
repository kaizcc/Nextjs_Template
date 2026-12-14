import Link from 'next/link';
import config from '~/config';
import { cn } from '~/lib/cn';

/** Square mark: black in light mode, white in dark mode. Replace with your own. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('h-7 w-7', className)}>
      <rect width="32" height="32" rx="8" className="fill-foreground" />
      <path
        d="M10 22V10l12 12V10"
        className="stroke-background"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ href = '/', className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      aria-label={`${config.name} home`}
      className={cn('group flex items-center gap-2 font-heading text-xl font-bold tracking-tight', className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:-rotate-6" />
      <span>{config.name}</span>
    </Link>
  );
}
