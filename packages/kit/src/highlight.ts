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
  /** Whether the line uses Parla, rather than only the framework. */
  readonly parla: boolean;
}

/** A `t.ns.key` call, also `t().…` in Solid and `t.value.…` in Vue scripts. */
const T_CALL = /\bt(?:\(\)|\.value)?(?:\.\w+)+/;
/** An object's key, `{ amount: 1 }`, or shorthand in a call's argument, `f({ amount, currency })`. */
const PROP =
  /(?<![\w$.])(?<!\?\s*)[A-Za-z_$][\w$]*(?=\??\s*:(?![:=]))|(?<=\(\{\s*(?:[\w$]+\s*(?::[^,{}]*)?,\s*)*)[A-Za-z_$][\w$]*(?=\s*[,}])/;
const TOKEN = new RegExp(
  [
    /(?<comment>\/\/.*|<!--.*?-->)|(?<key>"(?:[^"\\]|\\.)*"(?=\s*:))|(?<string>"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/
      .source,
    `(?<prop>${PROP.source})`,
    /\b(?<keyword>import|from|export|const|let|function|return|type|interface|extends|typeof|as|await|async|if|new|default|satisfies|declare|readonly)\b/
      .source,
    /(?<number>\b\d[\d_]*(?:\.\d+)?\b)/.source,
    `(?<t>${T_CALL.source})`,
  ].join('|'),
  'g',
);
const KINDS = ['comment', 'key', 'string', 'prop', 'keyword', 'number', 't'] as const;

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

/** Parla's packages, the app's instance and what `parla build` writes. */
const PARLA_MODULE = /^@parlajs\/|(?:^|\/)(?:parla\.[jt]sx?$|parla\/|namespaces\/)/;
const IMPORT =
  /^[ \t]*import\s+(?:type\s+)?(?<names>[\w$\s,*]*(?:\{[^}]*\})?)\s*from\s+'(?<module>[^']+)'/gm;
/** `const x = parla.y` or `const { x } = await useY()`: what it binds is Parla's too. */
const BINDING =
  /^\s*(?:export\s+)?(?:const|let)\s+(?<pattern>[\w$]+|\{[^}]*\})\s*=\s*(?:\$derived\()?(?:await\s+)?(?<from>[\w$]+)\s*[(.]/;
const NAME = /(?<![\w$.])[\w$]+(?![\w$])/g;

/** Local names in an import or destructuring list: `{ a, type b as c, d: e }` gives a, c, e. */
const bound = (pattern: string): Array<string> =>
  pattern
    .replaceAll(/[{}*]|\btype\s/g, '')
    .split(',')
    .map(
      (part) =>
        part
          .split(/\sas\s|:/)
          .at(-1)
          ?.trim() ?? '',
    )
    .filter((name) => name !== '');

/** The source's lines that import from Parla, and the names they bring in. */
function imports(source: string): { lines: Set<number>; names: Set<string> } {
  const lines = new Set<number>();
  // The instance keeps its name where a function takes it as a parameter.
  const names = new Set(['parla']);
  for (const match of source.matchAll(IMPORT)) {
    const { module = '', names: list = '' } = match.groups ?? {};
    if (PARLA_MODULE.test(module)) {
      const first = source.slice(0, match.index).split('\n').length - 1;
      for (const offset of match[0].split('\n').keys()) {
        lines.add(first + offset);
      }
      for (const name of bound(list)) {
        names.add(name);
      }
    }
  }
  return { lines, names };
}

/** Block comments stay plain text in the tokens; `{/*` is JSX's. */
const BLOCK_COMMENT = /^\s*(?:\{?\/\*|\*)/;
const INTERPOLATION = /\$\{[^}]*\}/g;

/** The code in a token: a Vue binding's `"…"`, also read as a key, and a template literal's `${…}`. */
function code({ kind, text }: Token): string {
  if (kind === undefined || kind === 'prop') {
    return text;
  }
  if (kind === 'string' && text.startsWith('`')) {
    return [...text.matchAll(INTERPOLATION)].join(' ');
  }
  return (kind === 'string' || kind === 'key') && text.startsWith('"') ? text : '';
}

const usesParla = (tokens: ReadonlyArray<Token>, names: Set<string>): boolean =>
  tokens.some((token) => {
    const text = code(token);
    return (
      token.kind === 't' ||
      T_CALL.test(text) ||
      [...text.matchAll(NAME)].some(([name]) => names.has(name))
    );
  });

const PARLA_FILE =
  /(?:^|\/)(?:parla\.config\.ts|parla\.[jt]sx?|routes\.ts|[^/]+\.d\.ts|[^/]+\.json)$/;

/** Parla's config, instance, routes' namespaces, catalogs and the types `parla build` writes. */
const isParlaFile = (label: string): boolean => PARLA_FILE.test(label);
const FRAMEWORK_FILE = /\.(?:[jt]sx|svelte|vue)$/;

/** A tab's marker class: a file only Parla needs, the framework's code or plain TypeScript. */
export function fileClass(label: string): 'parla-file' | 'framework-file' | 'ts-file' {
  if (isParlaFile(label)) {
    return 'parla-file';
  }
  return FRAMEWORK_FILE.test(label) ? 'framework-file' : 'ts-file';
}

/**
 * Highlighted source; a `// @ts-expect-error <message>` line marks the next line as an error.
 * A Parla file is all Parla, so its lines are not marked.
 */
export function highlight(source: string, label: string): Array<Line> {
  const out: Array<Line> = [];
  const setup = isParlaFile(label);
  const { lines, names } = imports(source);
  let error: string | undefined;
  for (const [index, line] of source.replace(/\n$/, '').split('\n').entries()) {
    const message = EXPECT.exec(line)?.groups?.message;
    if (message === undefined) {
      const tokens = tokenize(line);
      const binding = BINDING.exec(line)?.groups;
      if (binding?.from !== undefined && names.has(binding.from)) {
        for (const name of bound(binding.pattern)) {
          names.add(name);
        }
      }
      const parla =
        !setup && (lines.has(index) || (!BLOCK_COMMENT.test(line) && usesParla(tokens, names)));
      out.push({ number: out.length, tokens, error, parla });
    }
    error = message;
  }
  return out;
}
