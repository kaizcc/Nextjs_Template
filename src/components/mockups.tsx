import type { Dictionary } from '~/i18n';
import { lastMonths, series } from '~/lib/demo-data';
import { cn } from '~/lib/cn';
import { AdjustmentsIcon, ArrowRightCircleIcon, ChevronDownIcon, GoogleLogo, SquaresIcon } from './ui/icons';
import { LineChart } from './ui/line-chart';
import { LogoMark } from './ui/logo';
import { Tile, TileFigure, TileHeading, TileTrend } from './ui/tile';

/**
 * HTML "screenshots" of the app, modelled on the reference product shots.
 * They always render in dark mode (the `dark` class scopes the tokens).
 */
const TILES = [
  ['mrr', '$', '', 'up', '20%'],
  ['revenue', '$', '', 'up', '12%'],
  ['visitors', '', '', 'down', '-4.3%'],
  ['returning', '', '', 'stale', '10%'],
] as const;

export function DashboardMockup({ t, locale, compact }: { t: Dictionary; locale: string; compact?: boolean }) {
  const labels = lastMonths(locale, 5);

  return (
    <div className="dark flex bg-background text-left text-foreground">
      <aside className="hidden w-16 shrink-0 flex-col items-center gap-4 border-r py-4 sm:flex md:w-20">
        <LogoMark className="mb-2 h-7 w-7" />
        <span className="rounded-lg bg-dark-800 p-2.5">
          <SquaresIcon className="h-5 w-5" />
        </span>
        <span className="p-2.5 text-gray-400">
          <AdjustmentsIcon className="h-5 w-5" />
        </span>
        <ArrowRightCircleIcon className="mt-auto h-5 w-5 text-gray-500" />
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex h-14 items-center gap-4 border-b px-4 sm:h-16 sm:px-5">
          <span className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm">
            {t.dashboard.organization} <ChevronDownIcon className="h-3.5 w-3.5" />
          </span>
          <span className="flex items-center gap-2 font-medium">
            <SquaresIcon className="h-5 w-5" /> {t.dashboard.title}
          </span>
          {!compact && (
            <span className="ml-auto hidden items-center gap-3 sm:flex">
              <span className="rounded-md bg-green-500/10 px-2 py-1 text-xs font-medium text-green-500">{t.dashboard.freePlan}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">J</span>
            </span>
          )}
        </div>

        <div className="flex flex-col gap-5 p-4 sm:p-5">
          <div>
            <div className="text-lg font-semibold sm:text-xl">
              {t.dashboard.welcome}john@example.com
            </div>
            <div className="text-sm text-gray-400">{t.dashboard.description}</div>
          </div>
          <div className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2', !compact && 'lg:grid-cols-4')}>
            {TILES.map(([key, prefix, suffix, trend, delta], i) => {
              const data = series(i + 11, 8);
              return (
                <Tile key={key} className={cn('bg-card', i > 1 && 'hidden sm:flex')}>
                  <TileHeading>
                    <span className="block truncate text-sm">{t.dashboard.tiles[key]}</span>
                  </TileHeading>
                  <div className="flex items-center justify-between gap-2">
                    <TileFigure>
                      {prefix}
                      {(data.at(-1)! * 97.3).toFixed(1)}
                      {suffix}
                    </TileFigure>
                    <TileTrend trend={trend}>{delta}</TileTrend>
                  </div>
                  <LineChart data={data} labels={labels} height={compact ? 120 : 104} />
                </Tile>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SignInMockup({ t }: { t: Dictionary }) {
  const field = 'h-10 rounded-md border border-input';
  return (
    <div className="dark relative w-full overflow-hidden rounded-2xl border bg-background p-6 text-foreground sm:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--color-gray-800),transparent_60%)] opacity-60" />
      <div className="relative mx-auto flex max-w-sm flex-col gap-5 rounded-xl border bg-background p-6 sm:p-8">
        <div className="text-center text-lg font-medium">{t.auth.signInHeading}</div>
        <div className={cn(field, 'relative flex items-center justify-center text-sm')}>
          <GoogleLogo className="absolute left-3 h-4 w-4" />
          {t.auth.signInWith.replace('{provider}', 'Google')}
        </div>
        <div className="text-center text-xs text-gray-400">{t.auth.orContinueWithEmail}</div>
        <div className="flex flex-col gap-2 text-sm text-gray-400">
          {t.auth.email}
          <div className={cn(field, 'flex items-center px-3 text-gray-500')}>your@email.com</div>
        </div>
        <div className="flex flex-col gap-2 text-sm text-gray-400">
          {t.auth.password}
          <div className={field} />
          <span className="text-xs">{t.auth.forgotPassword}</span>
        </div>
        <div className="flex h-10 items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground">
          {t.common.signIn}
        </div>
        <div className="text-center text-xs">
          {t.auth.noAccount} <span className="font-medium underline underline-offset-4">{t.common.signUp}</span>
        </div>
      </div>
    </div>
  );
}

/** Product window cut off at the edge of a soft backdrop (like a laptop shot). */
export function WindowShowcase({ children }: React.PropsWithChildren) {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 via-gray-200 to-gray-400 pt-8 pl-8 dark:from-gray-700 dark:via-gray-900 dark:to-black">
      <div className="overflow-hidden rounded-tl-xl border-t border-l border-black/20 shadow-2xl dark:border-white/10">
        {children}
      </div>
    </div>
  );
}
