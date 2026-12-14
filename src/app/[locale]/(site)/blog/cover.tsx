/** Generated monochrome cover, so posts need no image files. Swap for an <img> if you prefer. */
export function Cover({ seed, title, className = '' }: { seed: string; title: string; className?: string }) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const angle = h % 360;
  const x = 20 + (h % 60);

  return (
    <div
      className={`relative flex items-end overflow-hidden rounded-xl bg-neutral-950 p-6 text-white ring-1 ring-black/5 dark:ring-white/10 ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at ${x}% 20%, rgb(255 255 255 / 0.22), transparent 55%), linear-gradient(${angle}deg, #0a0a0a, #262626)`,
      }}
    >
      {/* subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-2xl transition-transform duration-700 group-hover:scale-125" />
      <span className="relative line-clamp-2 text-2xl font-semibold tracking-tight">{title}</span>
    </div>
  );
}
