const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env

export const backendApiBaseUrl = (
  process.env.UMCINE_MEMBER_API_PATH ||
  viteEnv?.VITE_API_BASE_URL ||
  viteEnv?.VITE_BACKEND_API_BASE_URL ||
  'http://localhost:3000'
).replace(/\/+$/, '')
