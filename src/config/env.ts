import { z } from 'zod'

const envSchema = z.object({
  VITE_APP_URL: z.url('VITE_APP_URL must be a valid URL'),
  VITE_API_BASE_URL: z.url('VITE_API_BASE_URL must be a valid URL'),
})

export type AppEnv = z.infer<typeof envSchema>

function validateEnv(rawEnv: Record<string, unknown>): AppEnv {
  const parsed = envSchema.safeParse({
    VITE_APP_URL: rawEnv.VITE_APP_URL,
    VITE_API_BASE_URL: rawEnv.VITE_API_BASE_URL,
  })

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n')
    throw new Error(`[env] Invalid environment configuration:\n${details}`)
  }

  return parsed.data
}

/**
 * Fail-fast validated environment configuration loaded at startup.
 */
export const env: AppEnv = validateEnv(import.meta.env)
