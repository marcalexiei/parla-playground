# AGENTS.md

Rules for agents in the [Parla](https://github.com/parlajs/parla) showcase.

## Always

- **Run `pnpm typecheck`, `pnpm check`, `pnpm lint` and `pnpm format:check` before handing work over.**
- **Never hand-edit `src/parla/`**: `parla build` writes it, in `packages/ui` first.
- **Fix Parla bugs in `../parla`** and take them once released; never patch `node_modules`.
- **Keep text short**; cut what code or a table shows.

## Layout

| Path                            |                                                                  |
| ------------------------------- | ---------------------------------------------------------------- |
| `apps/index`                    | Links to the apps, on core alone; they build into its `dist/`    |
| `apps/{react,solid,svelte,vue}` | The same pages, on that adapter: `src/pages/<id>/`               |
| `packages/kit`                  | Their framework-free half: catalogs, config, router, lab, styles |
| `packages/kit/src/adapters.ts`  | Every adapter: the index, ports and `dist/` folders read it      |
| `packages/ui`                   | Owns and builds `common` (ICU); components per framework         |
| `e2e`                           | Playwright, on the built `dist/`: one spec runs every adapter    |
| `x18n.config.ts`                | [x18n](https://x18n.dev) checks, via `@parlajs/x18n-plugin`      |
| `oxlint.config.ts`              | oxlint, type-aware: lint after `parla build`                     |
| `.github/workflows`             | `pages.yml` builds and deploys to GitHub Pages                   |

- **Parla comes from npm**: `pnpm update '@parlajs/*' --latest` takes a release.
- **A new adapter needs an entry in `packages/kit/src/adapters.ts` and its app in `apps/`.**
- **Components get `t` from `useParla([ns])` or a `{ t }: { t: Translations<typeof ns> }` parameter**,
  each `ns` imported from a `namespaces/<ns>.js` module: x18n reads nothing else.
- **All apps behave the same**: change a page in all four, sharing what needs no framework in `packages/kit`.
- **A page's behaviour change updates `e2e/tests`**: `pnpm build && pnpm test:e2e`.
- **A page's namespaces go in its route's `namespaces`** (`routes.ts`), so it never suspends.
- **`packages/ui` pins each framework and its peers as its app does**: two copies would break context.
- **Keys reach x18n as `ns:path.to.key`**.
- **x18n reads React's usages only**: a key only another app uses is reported as unused, as a warning.
- **After updating `@parlajs/x18n-plugin`, delete `node_modules/.cache/x18n`**: the cache ignores the plugin.

## Conventions

- **A comment states the reason**, in one line.
- **A commit is a one-line conventional subject**: no body, no co-author.
