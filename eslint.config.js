import js from '@eslint/js'
import globals from 'globals'
import astro from 'eslint-plugin-astro'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', '.astro']),
  {
    files: ['**/*.{js,mjs,ts,astro}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      astro.configs.recommended,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
