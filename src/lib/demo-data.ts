/** Deterministic pseudo-random demo data (identical on server & client). */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function series(seed: number, points = 8, base = 5) {
  const rand = seeded(seed * 7919 + 1);
  let v = base;
  return Array.from({ length: points }, () => {
    v = Math.max(0.5, v + (rand() - 0.42) * 3);
    return Number(v.toFixed(1));
  });
}

export function lastMonths(locale: string, count = 8) {
  const fmt = new Intl.DateTimeFormat(locale, { month: 'short' });
  const now = new Date();
  return Array.from({ length: count }, (_, i) =>
    fmt.format(new Date(now.getFullYear(), now.getMonth() - (count - i), 1)),
  );
}
