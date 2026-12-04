import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { domConfig } from '@marcalexiei/oxlint-config/dom';
import { nodeConfig } from '@marcalexiei/oxlint-config/node';
import { reactConfig } from '@marcalexiei/oxlint-config/react';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig, domConfig, typescriptConfig],

  // `parla build` writes `src/parla/`.
  ignorePatterns: ['**/src/parla/**'],

  env: {
    browser: true,
  },

  options: {
    reportUnusedDisableDirectives: 'error',
    typeAware: true,
  },

  rules: {
    // As in Parla: a module exports next to what it defines, so its shape reads top to bottom.
    'import/exports-last': 'off',
  },

  overrides: [
    {
      // Each line is a type error pinned with `@ts-expect-error`, so its values are error-typed.
      files: ['apps/*/src/pages/type-errors/examples.{ts,tsx}'],
      rules: {
        'typescript/no-floating-promises': 'off',
        'typescript/no-unsafe-call': 'off',
        'typescript/no-unsafe-member-access': 'off',
      },
    },
    {
      // All browser code, so the hooks in `.ts` modules are checked too.
      files: ['apps/react/src/**', 'packages/ui/src/react/**'],
      ...reactConfig,
    },
    {
      // `vue-tsc` and `svelte-check` check these: oxlint reads their scripts alone.
      files: ['**/*.{vue,svelte}'],
      rules: {
        'eslint/no-undef': 'off',
        'eslint/no-use-before-define': 'off',
        // A recursive component imports itself.
        'import/no-cycle': 'off',
        'import/no-self-import': 'off',
        // One without imports is still a module.
        'import/unambiguous': 'off',
      },
    },
    {
      // tsgolint types what they import from a component as an error.
      files: ['apps/{svelte,vue}/src/**/*.ts', 'packages/ui/src/{svelte,vue}/**/*.ts'],
      rules: {
        'typescript/no-unsafe-argument': 'off',
        'typescript/no-unsafe-assignment': 'off',
        'typescript/no-unsafe-return': 'off',
      },
    },
    {
      // A test's steps run in order.
      files: ['e2e/**'],
      rules: { 'eslint/no-await-in-loop': 'off' },
    },
    {
      // Only these run on Node; the rest runs in the browser.
      files: ['**/*.config.{js,ts}', 'packages/kit/src/{parla-config,vite}.ts'],
      ...nodeConfig,
      env: { node: true },
    },
  ],
});
