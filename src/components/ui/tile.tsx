import { cn } from '~/lib/cn';
import { ArrowDownIcon, ArrowUpIcon, Bars2Icon } from './icons';

type Trend = 'up' | 'down' | 'stale';

export function Tile({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-lg border border-gray-100 bg-background p-5 dark:border-dark-800 transition-shadow duration-300 hover:shadow-lg hover:shadow-gray-100 dark:hover:shadow-black',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TileHeading({ children }: React.PropsWithChildren) {
  return <h6 className="text-base font-normal text-gray-500 dark:text-gray-400">{children}</h6>;
}

export function TileFigure({ children }: React.PropsWithChildren) {
  return <div className="text-3xl font-bold tabular-nums">{children}</div>;
}

const badgeStyles: Record<Trend, string> = {
  up: 'bg-green-50 text-green-600 dark:bg-green-500/10',
  down: 'bg-red-50 text-red-600 dark:bg-red-500/10',
  stale: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10',
};

export function TileBadge({ trend, children }: React.PropsWithChildren<{ trend: Trend }>) {
  return (
    <span className={cn('inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-sm font-medium', badgeStyles[trend])}>
      {children}
    </span>
  );
}

export function TileTrend({ trend, children }: React.PropsWithChildren<{ trend: Trend }>) {
  const Icon = trend === 'up' ? ArrowUpIcon : trend === 'down' ? ArrowDownIcon : Bars2Icon;
  const color = trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-yellow-500';
  return (
    <TileBadge trend={trend}>
      <span className="flex items-center gap-1">
        <Icon className={cn('h-4 w-4', color)} />
        {children}
      </span>
    </TileBadge>
  );
}
