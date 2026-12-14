import { cn } from '~/lib/cn';

const headingStyles = {
  1: 'text-4xl font-bold tracking-tight',
  2: 'pb-2 text-3xl font-semibold tracking-tight',
  3: 'text-2xl font-semibold tracking-tight',
  4: 'text-xl font-semibold tracking-tight',
  5: 'text-lg font-medium',
  6: 'text-base font-medium',
};

export function Heading({
  type = 1,
  className,
  children,
}: React.PropsWithChildren<{ type?: 1 | 2 | 3 | 4 | 5 | 6; className?: string }>) {
  const Tag = `h${type}` as const;
  return (
    <Tag className={cn('font-heading scroll-m-20 dark:text-white', headingStyles[type], className)}>
      {children}
    </Tag>
  );
}

/** Large muted subtitle with a subtle gradient in dark mode. */
export function SubHeading({
  as: Tag = 'h2',
  className,
  children,
}: React.PropsWithChildren<{ as?: 'h2' | 'h3' | 'p' | 'div'; className?: string }>) {
  return (
    <Tag>
      <span
        className={cn(
          'flex flex-col gap-1 bg-gradient-to-br bg-clip-text text-xl font-normal text-gray-500 lg:text-2xl',
          'dark:from-white dark:via-gray-300 dark:to-gray-400 dark:text-transparent',
          className,
        )}
      >
        {children}
      </span>
    </Tag>
  );
}

/** Rounded "pill" label shown above section titles. */
export function Pill({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={cn(
        'inline-flex w-auto items-center gap-2 rounded-full px-4 py-2 text-center text-sm font-normal text-gray-500 shadow',
        'dark:bg-gradient-to-br dark:from-gray-200 dark:via-gray-400 dark:to-gray-700 dark:bg-clip-text dark:text-transparent dark:shadow-dark-700',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Container({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>;
}

export function Divider({ className }: { className?: string }) {
  return <hr className={cn('w-full border-gray-100 dark:border-dark-900', className)} />;
}

/** Centered page title + subtitle used by Pricing, FAQ, Blog, Docs. */
export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center animate-in fade-in slide-in-from-top-8 duration-700">
      <Heading type={1}>{title}</Heading>
      <SubHeading>{subtitle}</SubHeading>
    </div>
  );
}
