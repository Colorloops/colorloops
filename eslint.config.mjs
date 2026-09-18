import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    files: ['tests/**/*.ts', 'tests/**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
  globalIgnores([
    '.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**',
    // Retired homepage contact section: legacy JSX comment text.
    'components/contact.tsx',
    // Retired project gallery: legacy JSX comment text.
    'components/projects.tsx',
    // Retired WebGL stage: legacy render purity and effect violations.
    'components/interactive-3d-background.tsx',
    // Retired personal resume: legacy unused imports.
    'components/resume.tsx',
  ]),
])
