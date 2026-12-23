//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config';
import queryPlugin from '@tanstack/eslint-plugin-query';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
  globalIgnores([
    '.output/',
    '.tanstack/',
    '.wrangler/',
    'dist/',
    'src/routeTree.gen.ts',
    'worker-configuration.d.ts'
  ]),
  ...tanstackConfig,
  ...queryPlugin.configs['flat/recommended'],
  reactHooks.configs.flat.recommended,
  {
    rules: {
      // Prettier owns import order
      'sort-imports': 'off',
      'import/order': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'off'
    }
  }
);
