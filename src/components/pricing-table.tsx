'use client';

import { useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { localize } from '~/i18n/config';
import { cn } from '~/lib/cn';
import { Button } from './ui/button';
import { CheckCircleIcon, SparklesIcon } from './ui/icons';

type Interval = 'monthly' | 'yearly';

export function PricingTable() {
  const { locale, t } = useI18n();
  const [interval, setInterval] = useState<Interval>('monthly');

  return (
    <div className="flex flex-col gap-12">
      <div className="flex justify-center">
        <div className="flex">
          {(['monthly', 'yearly'] as const).map((value, index) => {
            const selected = value === interval;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setInterval(value)}
                className={cn(
                  'flex h-10 cursor-pointer items-center gap-1 border border-input px-4 text-sm transition-colors',
                  index === 0 ? 'rounded-l-md border-r-0' : 'rounded-r-md',
                  selected
                    ? 'font-semibold text-foreground'
                    : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-dark-900',
                )}
              >
                {selected && <CheckCircleIcon className="h-4 w-4 animate-in zoom-in-50 fade-in duration-300" />}
                {t.pricing[value]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col items-stretch justify-center gap-6 lg:flex-row lg:items-start lg:gap-4">
        {t.pricing.products.map((product) => (
          <div
            key={product.name}
            className={cn(
              'relative flex w-full flex-col justify-between gap-6 rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 lg:w-4/12 xl:max-w-xs xl:p-8',
              product.recommended
                ? 'border-2 border-primary shadow-xl shadow-black/10 dark:shadow-white/5'
                : 'border border-gray-100 hover:shadow-lg dark:border-dark-900',
            )}
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-6">
                <h3 className="text-2xl font-semibold tracking-tight">{product.name}</h3>
                {product.badge && (
                  <span
                    className={cn(
                      'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium',
                      product.recommended ? 'bg-primary text-primary-foreground' : 'bg-gray-50 text-gray-500',
                    )}
                  >
                    {product.recommended && <SparklesIcon className="h-4 w-4" />}
                    {product.badge}
                  </span>
                )}
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{product.description}</span>
            </div>

            <div className="flex items-end gap-1">
              {/* `key` re-mounts the price so it animates on every switch */}
              <div key={interval} className="animate-in fade-in slide-in-from-left-4 duration-500">
                <span className="text-2xl font-bold lg:text-3xl xl:text-4xl">{product.price[interval]}</span>
              </div>
              {product.price[interval].match(/\d/) && (
                <span className="text-lg text-gray-500 lowercase dark:text-gray-400">
                  /{interval === 'monthly' ? t.pricing.month : t.pricing.year}
                </span>
              )}
            </div>

            <ul className="flex flex-col gap-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 font-medium">
                  <CheckCircleIcon className="h-5 w-5 shrink-0" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              block
              variant={product.recommended ? 'default' : 'outline'}
              href={localize(locale, product.price.monthly.match(/\d/) ? '/auth/sign-up' : '/faq')}
            >
              {product.cta}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
