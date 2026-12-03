import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

import { initialsOf } from '@/lib/mock'

export type Session = {
  name: string
  username: string
  email: string
}

type PendingSignup = Session

type AuthContextValue = {
  session: Session | null
  pending: PendingSignup | null
  user: Session & { initials: string; color: string }
  startSignup: (data: PendingSignup) => void
  verify: () => void
  login: (identifier: string, remember: boolean) => void
  logout: () => void
}

const SESSION_KEY = 'loop-session'
const PENDING_KEY = 'loop-pending-signup'
const USER_COLOR = '#E5D9FF'

// Shown until someone signs up with their own details (matches the design's demo account).
const DEMO_USER: Session = { name: 'Inshiya R.', username: 'inshiya', email: 'inshiya@example.com' }

function read<T>(storage: Storage, key: string): T | null {
  try {
    const raw = storage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(
    () => read<Session>(localStorage, SESSION_KEY) ?? read<Session>(sessionStorage, SESSION_KEY),
  )
  const [pending, setPending] = useState<PendingSignup | null>(() =>
    read<PendingSignup>(sessionStorage, PENDING_KEY),
  )

  const persist = useCallback((next: Session, remember: boolean) => {
    const store = remember ? localStorage : sessionStorage
    store.setItem(SESSION_KEY, JSON.stringify(next))
    setSession(next)
  }, [])

  const startSignup = useCallback((data: PendingSignup) => {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(data))
    setPending(data)
  }, [])

  const verify = useCallback(() => {
    persist(pending ?? DEMO_USER, true)
    sessionStorage.removeItem(PENDING_KEY)
    setPending(null)
  }, [pending, persist])

  const login = useCallback(
    (identifier: string, remember: boolean) => {
      const isEmail = identifier.includes('@') && !identifier.startsWith('@')
      const username = isEmail ? identifier.split('@')[0] : identifier.replace(/^@/, '')
      const known = read<Session>(localStorage, SESSION_KEY)
      persist(
        known && (known.username === username || known.email === identifier)
          ? known
          : username === DEMO_USER.username
            ? DEMO_USER
            : { name: username, username, email: isEmail ? identifier : `${username}@example.com` },
        remember,
      )
    },
    [persist],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    setSession(null)
  }, [])

  const value = useMemo<AuthContextValue>(() => {
    const base = session ?? DEMO_USER
    return {
      session,
      pending,
      user: { ...base, initials: initialsOf(base.name), color: USER_COLOR },
      startSignup,
      verify,
      login,
      logout,
    }
  }, [session, pending, startSignup, verify, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

/** "aarav@example.com" → "a•••••@example.com" */
// eslint-disable-next-line react-refresh/only-export-components
export function maskEmail(email: string) {
  const [local, domain] = email.split('@')
  if (!domain) return email
  return `${local[0] ?? ''}•••••@${domain}`
}
