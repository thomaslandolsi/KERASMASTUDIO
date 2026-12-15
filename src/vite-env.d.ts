/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ID?: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '@fontsource-variable/big-shoulders-display'
