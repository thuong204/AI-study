// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintConfigPrettier = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  expoConfig,
  eslintConfigPrettier,
  {
    ignores: ['dist/*', 'node_modules/*', '.expo/*', 'babel.config.js'],
  },
  {
    // The bundled TypeScript import resolver has an incompatible interface with
    // this ESLint version. TypeScript itself already reports unresolved imports,
    // so we disable the resolver-dependent import rules here.
    settings: {
      'import/resolver': { node: true },
    },
    rules: {
      'import/namespace': 'off',
      'import/no-unresolved': 'off',
      'import/default': 'off',
      'import/export': 'off',
      'import/no-named-as-default': 'off',
      'import/no-named-as-default-member': 'off',
      'import/no-duplicates': 'off',
      'react/display-name': 'off',
      // Reanimated's `sharedValue.value = ...` is the intended API but trips the
      // React Compiler immutability lint, so disable it project-wide.
      'react-hooks/immutability': 'off',
    },
  },
]);
