import type { Locale } from '~/i18n/config';
import { getDocsTree, type DocNode } from '~/lib/content';
import { DocsSidebar, type NavNode } from '~/components/docs-sidebar';
import { Container } from '~/components/ui/typography';

const toNav = (nodes: DocNode[]): NavNode[] =>
  nodes.map((n) => ({ slug: n.slug, title: n.title, hasPage: !!n.file, children: toNav(n.children) }));

export default async function DocsLayout({
  children,
  params,
}: React.PropsWithChildren<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return (
    <Container className="flex">
      <DocsSidebar tree={toNav(getDocsTree(locale as Locale))} />
      <div className="min-w-0 flex-1">{children}</div>
    </Container>
  );
}
