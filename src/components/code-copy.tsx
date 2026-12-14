'use client';

import { useEffect } from 'react';
import { useI18n } from '~/i18n/provider';

const copyIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25"/></svg>';

/** Adds a copy button to every <pre> inside `selector`. */
export function CodeCopy({ selector = '.prose' }: { selector?: string }) {
  const { t } = useI18n();

  useEffect(() => {
    const buttons: HTMLButtonElement[] = [];
    document.querySelectorAll<HTMLPreElement>(`${selector} pre`).forEach((pre) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.title = t.common.copy;
      btn.setAttribute('aria-label', t.common.copy);
      btn.innerHTML = copyIcon;
      btn.className =
        'absolute top-2 right-2 cursor-pointer rounded-md border bg-background p-1.5 text-gray-500 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 [pre:hover>&]:opacity-100';
      btn.onclick = async () => {
        await navigator.clipboard.writeText(pre.querySelector('code')?.innerText ?? '');
        btn.textContent = t.common.copied;
        btn.classList.add('text-xs', 'px-2');
        setTimeout(() => {
          btn.innerHTML = copyIcon;
          btn.classList.remove('text-xs', 'px-2');
        }, 1500);
      };
      pre.appendChild(btn);
      buttons.push(btn);
    });
    return () => buttons.forEach((b) => b.remove());
  }, [selector, t]);

  return null;
}
