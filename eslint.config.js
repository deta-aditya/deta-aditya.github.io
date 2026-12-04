import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

// Globals that touch the outside world. The core must stay pure, so it may not use them.
const IMPURE_GLOBALS = [
  'window',
  'document',
  'navigator',
  'location',
  'history',
  'localStorage',
  'sessionStorage',
  'fetch',
  'setTimeout',
  'clearTimeout',
  'setInterval',
  'clearInterval',
  'requestAnimationFrame',
  'matchMedia',
  'console',
].map((name) => ({ name, message: 'The core is pure. Do this in the shell and pass the result in.' }))

export default tseslint.config(
  { ignores: ['**/dist/**', '**/coverage/**', '**/node_modules/**', 'prototypes/**'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    languageOptions: { ecmaVersion: 2023, globals: { ...globals.es2021 } },
    rules: {
      // typescript.md: `type` over `interface`
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      // typescript.md: constant object over `enum`
      'no-restricted-syntax': [
        'error',
        { selector: 'TSEnumDeclaration', message: 'Use a constant object with `as const` instead of an enum.' },
      ],
      // typescript.md: arrow function over traditional function
      'func-style': ['error', 'expression'],
      'prefer-arrow-callback': 'error',
      // typescript.md: never `any`, use `unknown`
      '@typescript-eslint/no-explicit-any': 'error',
      // typescript.md: no more than 3 arguments
      'max-params': ['error', 3],
      // typescript.md: `T[]` in general (generics are checked by review)
      '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],
      // typescript.md: prefer parsing over casting
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'as', objectLiteralTypeAssertions: 'never' }],
      // typescript.md: classes must be immutable
      '@typescript-eslint/prefer-readonly': 'off',
      // naming.md: camelCase, PascalCase, MACRO_CASE
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'default', format: ['camelCase'], leadingUnderscore: 'allow' },
        { selector: 'variable', format: ['camelCase', 'PascalCase', 'UPPER_CASE'], leadingUnderscore: 'allow' },
        { selector: 'typeLike', format: ['PascalCase'] },
        { selector: 'typeParameter', format: ['PascalCase'], custom: { regex: '^[A-Z]$', match: true } },
        { selector: 'property', format: null },
        { selector: 'import', format: null },
      ],
    },
  },

  // The core is pure: no React, no browser, no timers.
  {
    files: ['packages/core/**/*.ts'],
    ignores: ['**/*.test.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['react', 'react-*', '@deta-aditya/web', '@deta-aditya/web/*'], message: 'The core never imports a framework or the shell.' },
          ],
        },
      ],
      'no-restricted-globals': ['error', ...IMPURE_GLOBALS],
    },
  },

  // The web app is a client app.
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    languageOptions: { globals: { ...globals.browser } },
    rules: reactHooks.configs.recommended.rules,
  },

  // Config files and tests.
  {
    files: ['**/*.config.{js,ts}', '**/*.test.{ts,tsx}'],
    languageOptions: { globals: { ...globals.node } },
    rules: { 'max-params': 'off' },
  },
)
