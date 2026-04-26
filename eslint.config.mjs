import payloadEsLintConfig from '@payloadcms/eslint-config'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default [
  ...payloadEsLintConfig,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: dirname,
      },
    },
  },
  {
    ignores: ['.next/', 'dist/', 'build/', 'examples/', 'src/_backup/'],
  },
]
