import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import type { ReactNode } from 'react'
import { ToastContainer } from 'react-toastify'

import { AuthProvider } from '@/features/auth/auth-context'
import { UploadProvider } from '@/features/upload/upload-context'
import { queryClient } from '@/lib/query-client'

import { ThemeProvider, useTheme } from './theme'

function Toasts() {
  const { theme } = useTheme()
  return <ToastContainer theme={theme} autoClose={3000} newestOnTop limit={3} />
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <UploadProvider>
            {children}
            <Toasts />
          </UploadProvider>
        </AuthProvider>
        {import.meta.env.DEV && <ReactQueryDevtools buttonPosition="bottom-left" />}
      </QueryClientProvider>
    </ThemeProvider>
  )
}
