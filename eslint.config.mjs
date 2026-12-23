import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import html from 'eslint-plugin-html'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const tsConfigs = tseslint.configs.recommended.map((config) => ({
  ...config,
  files: ['**/*.ts', '**/*.mts', '**/*.cts'],
}))

export default [
  {
    ignores: ['dist/**', 'node_modules/**', '.husky/**'],
  },
  js.configs.recommended,
  ...tsConfigs,
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['*.config.{js,mjs,ts}', 'eslint.config.mjs'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ['**/*.riot', '**/*.html'],
    plugins: {
      html,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
    },
    settings: {
      'html/html-extensions': ['.html', '.riot'],
    },
  },
  eslintConfigPrettier,
]
