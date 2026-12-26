import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const layers = ['_app', '_pages', 'widgets', 'features', 'entities', 'shared'];

const layerRules = layers.map((layer, index) => {
  const forbidden = layers.slice(0, layer === 'shared' || layer === '_app' ? index : index + 1);
  return {
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...forbidden.map((name) => ({
              group: [`@/${name}/**`],
              message: 'Используйте нижележащий слой или относительный импорт внутри слайса.',
            })),
            {
              regex: '^@/(_pages|widgets|features|entities)/[^/]+/(?!server$)',
              message: 'Импортируйте через публичный API слайса.',
            },
          ],
        },
      ],
    },
  };
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...layerRules,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
