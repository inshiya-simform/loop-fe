import { useEffect, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'

import { env } from '@/config/env'
import { paths } from '@/config/paths'
import { http } from '@/lib/http'
import { delay } from '@/lib/mock'

import { useAuth } from './auth-context'
import {
  fieldErrors,
  loginSchema,
  otpSchema,
  signupSchema,
  type FieldErrors,
  type SignupValues,
} from './schemas'

export function useSignupForm() {
  const { startSignup } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState<SignupValues>({
    name: '',
    username: '',
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<FieldErrors<SignupValues>>({})
  const [submitting, setSubmitting] = useState(false)

  const usernameOk = signupSchema.shape.username.safeParse(values.username).success

  const set = (key: keyof SignupValues) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const submit = async (e?: FormEvent) => {
    e?.preventDefault()
    const parsed = signupSchema.safeParse(values)
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error))
      return
    }
    setSubmitting(true)
    try {
      if (env.VITE_API_URL) await http.post('/auth/signup', parsed.data)
      else await delay(300)
      startSignup({
        name: parsed.data.name,
        username: parsed.data.username,
        email: parsed.data.email,
      })
      navigate(paths.verify)
    } finally {
      setSubmitting(false)
    }
  }

  return { values, set, errors, submit, submitting, usernameOk }
}

export function useLoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({})
  const [submitting, setSubmitting] = useState(false)

  const submit = async (e?: FormEvent) => {
    e?.preventDefault()
    const parsed = loginSchema.safeParse({ identifier, password, remember })
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error))
      return
    }
    setSubmitting(true)
    try {
      if (env.VITE_API_URL) await http.post('/auth/login', parsed.data)
      else await delay(300)
      login(parsed.data.identifier, parsed.data.remember)
      const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname
      navigate(from && from !== paths.login ? from : paths.home, { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  return {
    identifier,
    setIdentifier: (v: string) => {
      setIdentifier(v)
      setErrors((e) => ({ ...e, identifier: undefined }))
    },
    password,
    setPassword: (v: string) => {
      setPassword(v)
      setErrors((e) => ({ ...e, password: undefined }))
    },
    remember,
    setRemember,
    errors,
    submit,
    submitting,
  }
}

const RESEND_SECONDS = 30

export function useVerifyForm() {
  const { verify, pending } = useAuth()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [seconds, setSeconds] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (seconds <= 0) return
    const t = window.setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => window.clearTimeout(t)
  }, [seconds])

  const submit = async (e?: FormEvent) => {
    e?.preventDefault()
    if (!otpSchema.safeParse(code).success) {
      setError('Enter all 6 digits')
      return
    }
    setSubmitting(true)
    try {
      if (env.VITE_API_URL) await http.post('/auth/verify', { email: pending?.email, code })
      else await delay(300)
      verify()
      navigate(paths.home, { replace: true })
    } catch {
      setError('That code didn’t match. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const resend = async () => {
    if (seconds > 0) return
    if (env.VITE_API_URL) await http.post('/auth/resend', { email: pending?.email })
    setSeconds(RESEND_SECONDS)
  }

  return {
    code,
    setCode: (v: string) => {
      setCode(v)
      setError(null)
    },
    error,
    submit,
    submitting,
    seconds,
    resend,
    timer: `0:${String(seconds).padStart(2, '0')}`,
  }
}
