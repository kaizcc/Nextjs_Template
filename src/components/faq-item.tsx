import { ChevronDownIcon } from './ui/icons';

/** Native <details> accordion — zero JS, animated chevron + content. */
export function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-gray-100 px-2 py-4 dark:border-dark-800">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <h2 className="text-lg font-medium text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
          {question}
        </h2>
        <ChevronDownIcon className="h-5 w-5 shrink-0 transition duration-300 group-open:-rotate-180" />
      </summary>
      <p className="py-2 text-gray-500 animate-in fade-in slide-in-from-top-2 duration-300 dark:text-gray-400">{answer}</p>
    </details>
  );
}
