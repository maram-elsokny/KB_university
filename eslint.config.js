import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'
import reactPlugin from 'eslint-plugin-react'


export default tseslint.config([
  globalIgnores(['dist']),
  {
      plugins: {
      react: reactPlugin,
    },
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    parserOptions: {
        ecmaFeatures: {
          jsx: true, // مهم عشان يدعم JSX
        },
      },
    settings: {
      react: {
        version: 'detect', // يخلي eslint يعرف نسخة React من package.json
      },
    },
  },

  reactPlugin.configs.flat,
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
])
