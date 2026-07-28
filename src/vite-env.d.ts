/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Backend base URL. Defaults to the local Docker Compose backend when unset. */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
