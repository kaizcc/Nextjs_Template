import { getDictionary } from '~/i18n';
import type { Locale } from '~/i18n/config';
import { PageHeader } from '~/components/app-shell';
import { SettingsTabs } from '~/components/settings-tabs';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return { title: getDictionary((await params).locale).dashboard.settings };
}

export default async function SettingsPage({ params }: Props) {
  const d = getDictionary((await params).locale).dashboard;
  return (
    <>
      <PageHeader title={d.settings} description={d.settingsDescription} />
      <SettingsTabs />
    </>
  );
}
