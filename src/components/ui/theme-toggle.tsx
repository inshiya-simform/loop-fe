import { cn } from 'cn'

import { useTheme } from '@/app/theme'
import { MoonIcon, SunIcon } from '@/components/icons'

/** Round sun/moon button used on the mobile screens and web auth. */
export function ThemeToggle({ variant = 'surface' }: { variant?: 'surface' | 'glass' }) {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title="Switch theme"
      className={cn(
        'flex size-11 flex-none items-center justify-center rounded-full',
        variant === 'surface'
          ? 'border-[1.5px] border-border-soft bg-surface text-fg'
          : 'bg-white/14 text-white',
      )}
    >
      {theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />}
    </button>
  )
}

/** Light / Dark segmented switch used in the web sidebar. */
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  const seg = (on: boolean) =>
    cn(
      'flex h-[34px] items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold',
      on ? 'bg-white text-ink' : 'bg-transparent text-[#B4B4BD]',
    )
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="grid grid-cols-2 gap-1 rounded-full bg-panel-2 p-1"
    >
      <button
        type="button"
        role="radio"
        aria-checked={theme !== 'dark'}
        onClick={() => setTheme('light')}
        className={seg(theme !== 'dark')}
      >
        <SunIcon size={16} />
        Light
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={theme === 'dark'}
        onClick={() => setTheme('dark')}
        className={seg(theme === 'dark')}
      >
        <MoonIcon size={16} />
        Dark
      </button>
    </div>
  )
}
