import payloadEsLintConfig from '@payloadcms/eslint-config'

export default [
  ...payloadEsLintConfig,
  {
    ignores: ['.next/', 'dist/', 'build/'],
  },
]
