import { highlight } from '@showcase/kit/highlight.ts';
import type { Line } from '@showcase/kit/highlight.ts';
import { Fragment } from 'react';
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
  return (
    <pre className="code" dir="ltr" translate="no">
      <code>
        {highlight(source, label).map((line) => (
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
