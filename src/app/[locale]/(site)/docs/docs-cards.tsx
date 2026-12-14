import Link from 'next/link';
import type { Locale } from '~/i18n/config';
import { localize } from '~/i18n/config';
import type { DocNode } from '~/lib/content';
import { ChevronRightIcon } from '~/components/ui/icons';

export function DocsCards({ nodes, locale, cta }: { nodes: DocNode[]; locale: Locale; cta: string }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {nodes.map((node, i) => (
        <Link
          key={node.slug}
          href={localize(locale, `/docs/${node.slug}`)}
          style={{ animationDelay: `${i * 80}ms` }}
          className="group flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
        >
          <div className="flex grow flex-col gap-2.5 rounded-t-2xl border border-b-0 border-gray-200 p-6 transition-colors group-hover:border-gray-300 dark:group-hover:border-dark-700 dark:border-dark-800">
            <h3 className="text-lg font-semibold dark:text-white">{node.title}</h3>
            {node.description && <p className="text-sm text-gray-500 dark:text-gray-400">{node.description}</p>}
          </div>
          <div className="rounded-b-2xl border border-gray-200 bg-gray-50 p-6 py-4 transition-colors group-hover:bg-gray-100 dark:border-dark-800 dark:bg-dark-900 dark:group-hover:bg-dark-800">
            <span className="flex items-center gap-2 font-semibold text-foreground">
              <span className="group-hover:underline">{cta}</span>
              <ChevronRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
