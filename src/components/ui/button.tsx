import Link from 'next/link';
import { cn } from '~/lib/cn';

const variants = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
  ghost: 'hover:bg-accent/50 hover:text-accent-foreground',
  custom: '',
};

const sizes = {
  default: 'h-10 px-4 text-sm',
  sm: 'h-9 px-3.5 text-sm',
  lg: 'h-14 px-6 text-lg',
};

export type ButtonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  round?: boolean;
  block?: boolean;
  loading?: boolean;
  href?: string;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

function buttonClassName({
  variant = 'default',
  size = 'default',
  round,
  block,
  className,
}: Pick<ButtonProps, 'variant' | 'size' | 'round' | 'block' | 'className'>) {
  return cn(
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap select-none',
    'ring-offset-background transition-[color,background-color,box-shadow,border-color] duration-200',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none',
    'disabled:pointer-events-none disabled:opacity-50 [&>*]:transition-transform [&>*]:duration-500 [&>*]:ease-out active:[&>*]:translate-y-0.5',
    round ? 'rounded-full' : 'rounded-md',
    block && 'w-full',
    variants[variant],
    sizes[size],
    className,
  );
}

/** Button, or a Next <Link> styled as a button when `href` is given. */
export function Button({
  variant,
  size,
  round,
  block,
  loading,
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = buttonClassName({ variant, size, round, block, className });
  const content = (
    <span className="flex items-center justify-center gap-2">
      {loading && <Spinner />}
      {children}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={loading || props.disabled} {...props}>
      {content}
    </button>
  );
}

export function Spinner({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={cn('animate-spin', className)} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
