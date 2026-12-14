type ClassValue = string | false | null | undefined | 0;

/** Tiny className joiner (no clsx / tailwind-merge needed). */
export function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(' ');
}
