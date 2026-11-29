import { useLocale, useParla } from '@parlajs/solid';
import { createMemo, createSignal, For, onSettled } from 'solid-js';
import type { Accessor, Element } from 'solid-js';

import { formatting } from '../../parla/namespaces/formatting.js';

const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

function createNow(): Accessor<Date> {
  const [now, setNow] = createSignal(new Date());
  onSettled(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return (): void => {
      clearInterval(id);
    };
  });
  return now;
}

export function FormattingDemo(): Element {
  const { t } = useParla([formatting]);
  const { locale } = useLocale();
  const [amount, setAmount] = createSignal(1234.5);
  const [currency, setCurrency] = createSignal('EUR');
  const [days, setDays] = createSignal(1);
  const now = createNow();
  const currencies = createMemo(() => new Intl.DisplayNames([locale()], { type: 'currency' }));

  return (
    <>
      <div class="controls">
        <label>
          {t().formatting.input.amount()}
          <input
            type="number"
            step="0.01"
            value={amount()}
            onInput={(event) => {
              setAmount(Number(event.currentTarget.value));
            }}
          />
        </label>
        <label>
          {t().formatting.input.currency()}
          <select
            onChange={(event) => {
              setCurrency(event.currentTarget.value);
            }}>
            <For each={CURRENCIES}>
              {(code) => (
                <option value={code} selected={code === currency()}>
                  {currencies().of(code)}
                </option>
              )}
            </For>
          </select>
        </label>
        <label>
          {t().formatting.input.days()} <code dir="ltr">{days()}</code>
          <input
            type="range"
            min={-7}
            max={14}
            value={days()}
            onInput={(event) => {
              setDays(event.currentTarget.valueAsNumber);
            }}
          />
        </label>
      </div>
      <ul class="values">
        <li>{t().formatting.price({ amount: amount(), currency: currency() })}</li>
        <li>{t().formatting.distance({ km: 42.195 })}</li>
        <li>{t().formatting.speed({ kmh: 129.7 })}</li>
        <li>{t().formatting.share({ ratio: 0.2563 })}</li>
        <li>{t().formatting.views({ views: 1_284_000 })}</li>
        <li>{t().formatting.date({ when: now() })}</li>
        <li>{t().formatting.time({ when: now() })}</li>
        <li>{t().formatting.datetime({ when: now() })}</li>
        <li>{t().formatting.relative({ days: days() })}</li>
      </ul>
    </>
  );
}
