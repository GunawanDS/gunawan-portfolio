import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { obfuscateClassesPlugin } from './build/obfuscateClasses'

const stripLibReplacement = () => {
  const files = [
    '.nuxt/tsconfig.app.json',
    '.nuxt/tsconfig.server.json',
    '.nuxt/tsconfig.shared.json',
    '.nuxt/tsconfig.node.json',
  ]
  for (const rel of files) {
    const file = resolve(process.cwd(), rel)
    if (!existsSync(file)) continue
    const content = readFileSync(file, 'utf-8')
    const cleaned = content.replace(/^\s*"libReplacement":.*,\r?\n/gm, '')
    if (cleaned !== content) writeFileSync(file, cleaned, 'utf-8')
  }
}

export default defineNuxtConfig({
  hooks: {
    'prepare:types': () => {
      setTimeout(stripLibReplacement, 50)
      setTimeout(stripLibReplacement, 250)
    },
    'app:templatesGenerated': () => {
      stripLibReplacement()
      setTimeout(stripLibReplacement, 100)
    },
    ready: () => {
      stripLibReplacement()
      setTimeout(stripLibReplacement, 150)
    },
    close: () => {
      stripLibReplacement()
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  sourcemap: {
    client: false,
    server: false,
  },
  vite: {
    plugins: [tailwindcss(), obfuscateClassesPlugin(process.cwd())],
    css: {
      modules: {
        generateScopedName:
          process.env.NODE_ENV === 'production'
            ? '_[hash:base64:7]'
            : '[local]_[hash:base64:4]',
      },
    },
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        module: 'esnext',
      },
    },
    nodeTsConfig: {
      compilerOptions: {
        module: 'esnext',
      },
    },
  },
  modules: ['@nuxt/icon'],
  runtimeConfig: {
    gmailUser: process.env.GMAIL_USER || '',
    gmailAppPassword: process.env.GMAIL_APP_PASSWORD || '',
  },
  css: [
    'devicon/devicon.min.css',
    'bootstrap/dist/css/bootstrap-grid.min.css',
    '~/assets/css/variables.css',
    '~/assets/css/main.css',
    '~/assets/css/responsive.css',
    '~/assets/css/tailwind.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Gunawan Dzakwan Sholeh — Fullstack Developer',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=3' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@600;700;800&display=swap',
        },
      ],
    },
  },
})
