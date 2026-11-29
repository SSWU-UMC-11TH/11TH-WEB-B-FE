const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env

export const backendApiBaseUrl = (
  (viteEnv ? viteEnv.VITE_API_BASE_URL || viteEnv.VITE_BACKEND_API_BASE_URL : process.env.NEXT_PUBLIC_API_BASE_URL) ||
  'http://localhost:3000'
).replace(/\/+$/, '')
