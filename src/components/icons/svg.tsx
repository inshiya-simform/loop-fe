import type { SVGProps } from 'react'

/**
 * Icons drawn exactly as in the Loop design. Every icon uses currentColor
 * so colour comes from Tailwind text-* classes; size via the `size` prop.
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & { size?: number }

export function Svg({ size = 24, ...props }: IconProps & { children: React.ReactNode }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...props} />
}
