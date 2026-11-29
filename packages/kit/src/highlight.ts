export interface Token {
  /** Its offset in the line. */
  readonly start: number;
  readonly kind: string | undefined;
  readonly text: string;
}

export interface Line {
  readonly number: number;
  readonly tokens: ReadonlyArray<Token>;
  /** The type error TypeScript reports on the line. */
  readonly error: string | undefined;
}

const TOKEN =
  /(?<comment>\/\/.*|<!--.*?-->)|(?<key>"(?:[^"\\]|\\.)*"(?=\s*:))|(?<string>"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(?<keyword>import|from|export|const|let|function|return|type|interface|extends|typeof|as|await|async|if|new|default|satisfies|declare|readonly)\b|(?<t>\bt(?:\(\)|\.value)?(?:\.\w+)+)/g;
const KINDS = ['comment', 'key', 'string', 'keyword', 't'] as const;

function tokenize(line: string): Array<Token> {
  const out: Array<Token> = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    out.push({ start: last, kind: undefined, text: line.slice(last, match.index) });
    const kind = KINDS.find((name) => match.groups?.[name] !== undefined);
    out.push({ start: match.index, kind, text: match[0] });
    last = match.index + match[0].length;
  }
  out.push({ start: last, kind: undefined, text: line.slice(last) });
  return out.filter(({ text }) => text !== '');
}

const EXPECT = /^\s*\/\/ @ts-expect-error (?<message>.*)$/;

/** Highlighted source; a `// @ts-expect-error <message>` line marks the next line as an error. */
export function highlight(source: string): Array<Line> {
  const out: Array<Line> = [];
  let error: string | undefined;
  for (const line of source.replace(/\n$/, '').split('\n')) {
    const message = EXPECT.exec(line)?.groups?.message;
    if (message === undefined) {
      out.push({ number: out.length, tokens: tokenize(line), error });
    }
    error = message;
  }
  return out;
}
