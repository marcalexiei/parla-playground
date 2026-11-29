import { countFallback } from '@playground/kit/lab.ts';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

/** A Suspense fallback that counts itself when it shows during a locale switch. */
export function Loading({ children }: { children: ReactNode }): ReactNode {
  useEffect(countFallback, []);
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true" />
      {children}
    </div>
  );
}
