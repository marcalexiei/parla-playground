# parla-playground

A showcase of [Parla](https://github.com/marcalexiei/parla), **live at
[marcalexiei.github.io/parla-playground](https://marcalexiei.github.io/parla-playground/)**: the same
pages in React, Solid, Svelte and Vue, each with the component and catalog that drive it.

| Page                 | Shows                                                                              |
| -------------------- | ---------------------------------------------------------------------------------- |
| Plurals and ordinals | ICU and MF2, side by side                                                          |
| Select               | Params typed per branch                                                            |
| Numbers and dates    | `Intl` formatting, and a custom `:relative` function                               |
| Rich text            | Tags as the framework's elements; default `markup` from the config                 |
| Lazy namespaces      | Loaded in a route loader versus waiting in `useParla`                              |
| Partial locales      | `de` falls back to English; Sappadino to German, then English; Friulian to Italian |
| Components           | Each component calls `useParla` for what it reads                                  |
| Shared package       | `packages/ui` owns and builds `common`                                             |
| Type errors          | Errors TypeScript really reports, pinned with `@ts-expect-error`                   |

Switch locale in the header; the bar below it delays chunks, logs each one fetched and highlights
what changed.

```sh
pnpm install
pnpm dev       # the index at http://localhost:5173, the apps on 5174 to 5177
pnpm build     # dist/
pnpm preview   # serves dist/
```

Catalogs and usages are checked by [x18n](https://x18n.dev), through
[`@parlajs/x18n-plugin`](https://marcalexiei.github.io/parla/tooling/x18n).

## Updating Parla

Parla isn't on npm yet: its tarballs are committed in `vendor/parla`.

```sh
pnpm parla:update                               # packs ../parla and reinstalls
PARLA_DIR=../other-checkout pnpm parla:update
```
