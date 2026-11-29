import { createHash } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

const SAFE_PREFIXES = [
  'devicon-',
  'is-',
  'theme-icon-',
  'back-top-fade-',
  'viewer-',
  'modal-fade-',
  'page-fade-',
  'preloader-exit-',
  'router-',
]

const SAFE_EXACT = new Set([
  'colored',
  'active',
  'reveal',
  'viewer',
])

const isSafeToKeep = (name: string): boolean => {
  if (SAFE_EXACT.has(name)) return true
  return SAFE_PREFIXES.some((prefix) => name.startsWith(prefix))
}

const hashName = (name: string): string => {
  const digest = createHash('md5').update(`gds_pf_${name}`).digest('hex')
  return `_${digest.slice(0, 7)}`
}

const buildClassMap = (rootDir: string): Map<string, string> => {
  const cssFiles = [
    resolve(rootDir, 'app/assets/css/variables.css'),
    resolve(rootDir, 'app/assets/css/main.css'),
    resolve(rootDir, 'app/assets/css/responsive.css'),
    resolve(rootDir, 'app/assets/css/tailwind.css'),
  ]

  const map = new Map<string, string>()
  const classRegex = /\.([a-zA-Z][a-zA-Z0-9_-]*)/g

  for (const file of cssFiles) {
    if (!existsSync(file)) continue
    const content = readFileSync(file, 'utf-8')
    let match: RegExpExecArray | null
    while ((match = classRegex.exec(content)) !== null) {
      const cls = match[1]
      if (!cls || cls.length < 3 || isSafeToKeep(cls)) continue
      if (/^(css|svg|png|jpg|webp|woff2?|ttf|eot|pdf|com|app)$/i.test(cls)) continue
      if (!map.has(cls)) {
        map.set(cls, hashName(cls))
      }
    }
  }

  return map
}

export const obfuscateClassesPlugin = (rootDir: string): Plugin => {
  let classMap: Map<string, string> | null = null

  const getMap = () => {
    if (!classMap) {
      classMap = buildClassMap(rootDir)
    }
    return classMap
  }

  return {
    name: 'obfuscate-portfolio-classes',
    apply: 'build',
    enforce: 'pre',

    transform(code, id) {
      const normalized = id.replace(/\\/g, '/')

      if (normalized.includes('/app/assets/css/') && normalized.endsWith('.css')) {
        const map = getMap()
        const transformed = code.replace(
          /\.([a-zA-Z][a-zA-Z0-9_-]*)/g,
          (full, cls: string) => {
            const hashed = map.get(cls)
            return hashed ? `.${hashed}` : full
          },
        )
        return { code: transformed, map: null }
      }

      if (normalized.includes('/app/') && normalized.endsWith('.vue')) {
        const map = getMap()
        const transformed = code.replace(
          /\bclass="([^"]+)"/g,
          (full, classList: string) => {
            const replaced = classList
              .split(/\s+/)
              .map((token) => map.get(token) ?? token)
              .join(' ')
            return `class="${replaced}"`
          },
        )
        return { code: transformed, map: null }
      }

      return null
    },
  }
}
