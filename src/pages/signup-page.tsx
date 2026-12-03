import { useState } from 'react'
import { Link } from 'react-router'

import { ArrowRightIcon, CheckIcon, EyeIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Field, TextInput } from '@/components/ui/field'
import { Logo } from '@/components/ui/logo'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { paths } from '@/config/paths'
import { WebAuthLayout } from '@/features/auth/components/web-auth-layout'
import { useSignupForm } from '@/features/auth/use-auth-forms'
import { useIsDesktop } from '@/hooks/use-media-query'

export default function SignupPage() {
  return useIsDesktop() ? <WebSignup /> : <MobileSignup />
}

function MobileSignup() {
  const { values, set, errors, submit, submitting, usernameOk } = useSignupForm()
  const [showPassword, setShowPassword] = useState(false)

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex min-h-dvh flex-col gap-7 bg-bg px-6 pt-14 pb-8 text-fg"
    >
      <div className="flex items-center gap-2.5">
        <Logo tile="panel" />
        <span className="ml-auto" />
        <ThemeToggle />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="m-0 font-display text-[34px] leading-[1.1] font-bold tracking-[-1px]">
          Create your account
        </h1>
        <p className="m-0 text-[15px] leading-normal text-muted">
          Watch short videos made for you, and share yours with friends.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <Field id="su-name" label="Full name" error={errors.name}>
          <TextInput
            id="su-name"
            autoComplete="name"
            placeholder="Your name"
            className="h-[52px]"
            value={values.name}
            onChange={(e) => set('name')(e.target.value)}
            invalid={!!errors.name}
            describedBy="su-name-error"
          />
        </Field>
        <Field id="su-user" label="Username" error={errors.username}>
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-4 text-base text-muted-2">@</span>
            <TextInput
              id="su-user"
              autoComplete="username"
              autoCapitalize="none"
              placeholder="username"
              className="h-[52px] pr-11 pl-[34px]"
              value={values.username}
              onChange={(e) => set('username')(e.target.value)}
              invalid={!!errors.username}
              describedBy="su-user-error"
            />
            {usernameOk && (
              <CheckIcon
                size={20}
                strokeWidth={2.4}
                role="img"
                aria-hidden={false}
                aria-label="Username available"
                className="absolute right-4 text-ok"
              />
            )}
          </div>
        </Field>
        <Field id="su-email" label="Email" error={errors.email}>
          <TextInput
            id="su-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="h-[52px]"
            value={values.email}
            onChange={(e) => set('email')(e.target.value)}
            invalid={!!errors.email}
            describedBy="su-email-error"
          />
        </Field>
        <Field id="su-pass" label="Password" error={errors.password}>
          <div className="relative flex items-center">
            <TextInput
              id="su-pass"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className="h-[52px] pr-14"
              value={values.password}
              onChange={(e) => set('password')(e.target.value)}
              invalid={!!errors.password}
              describedBy="su-pass-error"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute right-1 flex size-11 items-center justify-center rounded-xl text-muted"
            >
              <EyeIcon size={20} />
            </button>
          </div>
        </Field>
      </div>

      <div className="mt-auto flex flex-col gap-3.5">
        <Button type="submit" size="xl" disabled={submitting}>
          Create account
          <ArrowRightIcon size={18} />
        </Button>
        <p className="m-0 text-center text-xs leading-normal text-muted-2">
          By continuing you agree to the Terms and Privacy Policy.
        </p>
        <p className="m-0 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to={paths.login} className="font-semibold text-fg underline hover:text-fg-2">
            Log in
          </Link>
        </p>
      </div>
    </form>
  )
}

function WebSignup() {
  const { values, set, errors, submit, submitting } = useSignupForm()
  return (
    <WebAuthLayout tab="signup">
      <div className="flex flex-col gap-2">
        <h2 className="m-0 font-display text-[32px] font-bold tracking-[-1px]">
          Create your account
        </h2>
        <p className="m-0 text-[15px] text-muted">It takes less than a minute.</p>
      </div>
      <form noValidate onSubmit={submit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <Field id="w-name" label="Full name" error={errors.name}>
            <TextInput
              id="w-name"
              autoComplete="name"
              placeholder="Your name"
              className="h-12 px-3.5 text-[15px]"
              value={values.name}
              onChange={(e) => set('name')(e.target.value)}
              invalid={!!errors.name}
              describedBy="w-name-error"
            />
          </Field>
          <Field id="w-user" label="Username" error={errors.username}>
            <TextInput
              id="w-user"
              autoComplete="username"
              autoCapitalize="none"
              placeholder="@username"
              className="h-12 px-3.5 text-[15px]"
              value={values.username}
              onChange={(e) => set('username')(e.target.value)}
              invalid={!!errors.username}
              describedBy="w-user-error"
            />
          </Field>
        </div>
        <Field id="w-email" label="Email" error={errors.email}>
          <TextInput
            id="w-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="h-12 px-3.5 text-[15px]"
            value={values.email}
            onChange={(e) => set('email')(e.target.value)}
            invalid={!!errors.email}
            describedBy="w-email-error"
          />
        </Field>
        <Field id="w-pass" label="Password" error={errors.password}>
          <TextInput
            id="w-pass"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            className="h-12 px-3.5 text-[15px]"
            value={values.password}
            onChange={(e) => set('password')(e.target.value)}
            invalid={!!errors.password}
            describedBy="w-pass-error"
          />
        </Field>
        <Button type="submit" size="lg" className="mt-2 text-base" disabled={submitting}>
          Create account
        </Button>
        <p className="m-0 text-center text-xs text-muted-2">
          By continuing you agree to the Terms and Privacy Policy.
        </p>
      </form>
    </WebAuthLayout>
  )
}
