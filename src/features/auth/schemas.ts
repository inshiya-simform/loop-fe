import { z } from 'zod'

export const signupSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name'),
  username: z
    .string()
    .trim()
    .transform((v) => v.replace(/^@/, ''))
    .pipe(
      z
        .string()
        .min(3, 'At least 3 characters')
        .max(24, 'At most 24 characters')
        .regex(/^[a-z0-9._]+$/i, 'Letters, numbers, dots and underscores only'),
    ),
  email: z.email('Enter a valid email'),
  password: z.string().min(8, 'At least 8 characters'),
})

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your email or username'),
  password: z.string().min(1, 'Enter your password'),
  remember: z.boolean(),
})

export const otpSchema = z.string().regex(/^\d{6}$/, 'Enter all 6 digits')

export type SignupValues = z.input<typeof signupSchema>
export type FieldErrors<T> = Partial<Record<keyof T, string>>

export function fieldErrors<T>(error: z.ZodError<T>): FieldErrors<T> {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '')
    if (key && !out[key]) out[key] = issue.message
  }
  return out as FieldErrors<T>
}
