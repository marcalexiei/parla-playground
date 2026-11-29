import { highlight } from '@playground/kit/highlight.ts';
import type { Line } from '@playground/kit/highlight.ts';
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

export function Code({ source }: { source: string }): ReactNode {
  return (
    <pre className="code" dir="ltr" translate="no">
      <code>
        {highlight(source).map((line) => (
          <span key={line.number}>
            {line.error === undefined ? (
              <Tokens line={line} />
            ) : (
              <>
                <span className="error-line">
                  <Tokens line={line} />
                </span>
                {'\n'}
                <span className="error-message">{line.error}</span>
              </>
            )}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  );
}
