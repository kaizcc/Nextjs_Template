/** Tiny dependency-free SVG line chart with a draw-in animation. */
export function LineChart({
  data,
  labels,
  height = 144,
  className = 'text-foreground',
}: {
  data: number[];
  labels?: string[];
  height?: number;
  className?: string;
}) {
  const w = 400;
  const h = 100;
  const pad = 6;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2),
  ]);

  // Smooth curve (Catmull-Rom -> cubic Bézier), like recharts' "monotone".
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }

  return (
    <div className={className}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full overflow-visible" style={{ height: height - 16 }}>
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
          className="animate-draw"
        />
      </svg>
      {labels && (
        <div className="mt-2 flex justify-between text-[9px] text-gray-500 dark:text-gray-400">
          {labels.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}
