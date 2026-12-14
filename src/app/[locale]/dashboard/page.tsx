import { getDictionary } from '~/i18n';
import type { Locale } from '~/i18n/config';
import { lastMonths, series } from '~/lib/demo-data';
import { PageHeader } from '~/components/app-shell';
import { LineChart } from '~/components/ui/line-chart';
import { Tile, TileBadge, TileFigure, TileHeading, TileTrend } from '~/components/ui/tile';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return { title: getDictionary((await params).locale).dashboard.title };
}

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  const d = getDictionary(locale).dashboard;
  const labels = lastMonths(locale);

  const tiles = [
    { key: 'mrr', prefix: '$', trend: 'up', delta: '20%' },
    { key: 'revenue', prefix: '$', trend: 'up', delta: '12%' },
    { key: 'fees', prefix: '$', trend: 'up', delta: '9%' },
    { key: 'newCustomers', trend: 'down', delta: '-25%' },
    { key: 'visitors', trend: 'down', delta: '-4.3%' },
    { key: 'returning', trend: 'stale', delta: '10%' },
    { key: 'churn', suffix: '%', trend: 'up', delta: '-10%' },
    { key: 'tickets', trend: 'up', delta: '-30%' },
  ] as const;

  const customers = [
    ['Pippin Oddo', 'Pro', '$100.2', 920, 'up', d.status.healthy],
    ['Väinö Pánfilo', 'Basic', '$40.6', 300, 'stale', d.status.possibleChurn],
    ['Giorgos Quinten', 'Pro', '$2004.3', 1000, 'up', d.status.healthy],
    ['Adhelm Otis', 'Basic', '$0', 10, 'down', d.status.churned],
  ] as const;

  const active = series(42, 12);
  const enter = 'animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both';

  return (
    <>
      <PageHeader title={`${d.welcome}john@example.com`} description={d.description} />
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tiles.map((tile, i) => {
            const data = series(i + 1);
            return (
              <div key={tile.key} style={{ animationDelay: `${i * 60}ms` }} className={enter}>
                <Tile>
                  <TileHeading>{d.tiles[tile.key]}</TileHeading>
                  <div className="flex flex-col gap-5">
                    <div className="flex justify-between">
                      <TileFigure>
                        {'prefix' in tile ? tile.prefix : ''}
                        {(data.at(-1)! * 97.3).toFixed(1)}
                        {'suffix' in tile ? tile.suffix : ''}
                      </TileFigure>
                      <TileTrend trend={tile.trend}>{tile.delta}</TileTrend>
                    </div>
                    <LineChart data={data} labels={labels} />
                  </div>
                </Tile>
              </div>
            );
          })}
        </div>

        <Tile className={`${enter} delay-500`}>
          <TileHeading>{d.tiles.activeUsers}</TileHeading>
          <div className="flex justify-between">
            <TileFigure>{Math.round(active.at(-1)! * 1000).toLocaleString(locale)}</TileFigure>
            <TileTrend trend="up">10%</TileTrend>
          </div>
          <LineChart data={active} labels={lastMonths(locale, 12)} height={220} />
        </Tile>

        <Tile className={`${enter} delay-700`}>
          <TileHeading>{d.tiles.customers}</TileHeading>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500 dark:text-gray-400">
                  {Object.values(d.table).map((h) => (
                    <th key={h} className="h-10 px-2 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {customers.map(([name, plan, mrr, logins, trend, status]) => (
                  <tr key={name} className="border-b transition-colors last:border-0 hover:bg-gray-50 dark:hover:bg-dark-900">
                    <td className="p-2 font-medium whitespace-nowrap">{name}</td>
                    <td className="p-2">{plan}</td>
                    <td className="p-2 tabular-nums">{mrr}</td>
                    <td className="p-2 tabular-nums">{logins}</td>
                    <td className="p-2">
                      <TileBadge trend={trend}>{status}</TileBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Tile>
      </div>
    </>
  );
}
