import { highlight } from '@showcase/kit/highlight.ts';
import type { Line } from '@showcase/kit/highlight.ts';
import { Fragment, useMemo } from 'react';
import type { ReactNode } from 'react';

function Tokens({ line }: { line: Line }): ReactNode {
  return line.tokens.map(({ start, kind, text }) =>
    kind ? (
      <span key={start} className={`tok-${kind}`}>
        {text}
      </span>
    ) : (
      text
    ),
  );
}

export function Code({ label, source }: { label: string; source: string }): ReactNode {
  const lines = useMemo(() => highlight(source, label), [source, label]);
  return (
    <pre className="code" dir="ltr" translate="no">
      <code>
        {lines.map((line) => (
          <Fragment key={line.number}>
            <span className={line.parla ? 'parla-line' : undefined}>
              {line.error === undefined ? (
                <Tokens line={line} />
              ) : (
                <span className="error-line">
                  <Tokens line={line} />
                </span>
              )}
              {'\n'}
            </span>
            {line.error !== undefined && (
              <>
                <span className="error-message">{line.error}</span>
                {'\n'}
              </>
            )}
          </Fragment>
        ))}
      </code>
    </pre>
  );
}
