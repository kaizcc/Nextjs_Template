/** Shared class strings, so form fields and toolbar buttons stay identical everywhere. */

export const inputClass =
  'h-10 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm transition-shadow outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-ring dark:placeholder:text-gray-500';

/** Square, rounded-corner icon button (theme, language, menu). */
export const iconButtonClass =
  'flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-gray-200 text-gray-600 transition-colors hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground dark:border-dark-700 dark:text-gray-300';

/** One option of a segmented control (settings page). */
export const segmentClass = (active: boolean) =>
  'flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ' +
  (active ? 'bg-gray-100 font-medium text-foreground dark:bg-dark-800' : 'text-gray-500 hover:text-foreground');
