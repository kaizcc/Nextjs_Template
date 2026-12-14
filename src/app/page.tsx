import { defaultLocale, locales } from '~/i18n/config';
import { LOCALE_KEY } from '~/lib/theme';

/**
 * "/" has no content of its own: send visitors to their saved locale,
 * else the browser language, else the default. Works on any static host.
 */
const script = `(function(){var ls=${JSON.stringify(locales)},l;try{l=localStorage.getItem('${LOCALE_KEY}')}catch(e){}if(ls.indexOf(l)<0){var n=(navigator.languages||[navigator.language]);for(var i=0;i<n.length&&ls.indexOf(l)<0;i++)l=String(n[i]).slice(0,2).toLowerCase()}if(ls.indexOf(l)<0)l='${defaultLocale}';location.replace('/'+l+'/'+location.search+location.hash)})()`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
    </>
  );
}
