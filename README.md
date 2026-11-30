# parla-playground

A showcase of [Parla](https://github.com/marcalexiei/parla): an index linking to one app per adapter,
React, Solid, Svelte and Vue. Each has the same pages, one per scenario, with the component and
catalog that drive it, and a link back to the index.

| Page            | Shows                                                                              |
| --------------- | ---------------------------------------------------------------------------------- |
| Plurals         | Cardinals and ordinals in ICU and MF2, side by side                                |
| Select          | Params typed per branch                                                            |
| Numbers & dates | `Intl` formatting, and a custom `:relative` function                               |
| Rich text       | Tags as the framework's elements; default `markup` from the config                 |
| Lazy namespaces | Loaded in a route loader versus waiting in `useParla`                              |
| Partial locales | `de` falls back to English; Sappadino to German, then English; Friulian to Italian |
| Components      | Each component calls `useParla` for what it reads                                  |
| Shared package  | `packages/ui` owns and builds `common`                                             |
| Type errors     | Errors TypeScript really reports, pinned with `@ts-expect-error`                   |

The header switches between `en`, `it`, `de` (partial), Sappadino (`de-IT-x-sappada`, a few texts),
Friulian (`fur`, falling back to Italian) and `ar` (right to left). The bar below it shows `setLocale` loading, adds a chunk delay, logs every
chunk fetched and highlights what changed.

What needs no framework lives in `packages/kit`: catalogs, config, router, lab, code panel logic and
styles. To add an adapter, add its entry to `packages/kit/src/adapters.ts` and its app to `apps/`.

```sh
pnpm dev         # the index at http://localhost:5173, the apps on 5174 to 5177
pnpm typecheck   # parla build, then tsc, in each package
pnpm check       # parla check, then x18n check
pnpm lint        # oxlint, type-aware; lint:fix fixes what it can
pnpm format      # oxfmt; format:check only checks
pnpm build       # dist/, with a relative base for any Pages path
```

## Parla

Parla isn't on npm yet: `pnpm-workspace.yaml` installs the tarballs in `vendor/parla`, committed so
CI builds without a Parla checkout. They come from `main`.

```sh
pnpm parla:update                          # pack ../parla, copy to vendor/, reinstall
PARLA_DIR=../other-checkout pnpm parla:update
```

## GitHub Pages

`.github/workflows/pages.yml` checks, builds and deploys `dist` on every push to `main`.
Before the first run, set **Settings → Pages → Source** to **GitHub Actions**. Routes live in the
hash, so the site works under `/<repo>/` without rewrites.

## x18n

[x18n](https://x18n.dev) checks catalogs and usages through Parla's plugin,
[`@parlajs/x18n-plugin`](https://github.com/marcalexiei/parla/tree/main/packages/x18n-plugin), which:

- reads each catalog under the namespace its `parla.config.ts` gives it;
- finds `t` from `const { t } = useParla([ns])` or, in a helper, a `{ t }: { t: Translations<typeof ns> }`
  parameter, naming each `ns` by the `namespaces/<ns>.js` it is imported from;
- reads params and markup with Parla's own parsers, knowing the configs' `functions` and `markup`;
- leaves per-branch select params to TypeScript.

Keys are `ns:path.to.key`, since Parla's paths contain dots.
