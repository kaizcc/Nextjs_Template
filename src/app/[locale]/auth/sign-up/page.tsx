import { getDictionary } from '~/i18n';
import type { Locale } from '~/i18n/config';
import { AuthForm } from '~/components/auth-form';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const t = getDictionary((await params).locale);
  return { title: t.common.signUp };
}

export default function Page() {
  return <AuthForm mode="sign-up" />;
}
