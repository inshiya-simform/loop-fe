import { type IconProps, Svg } from './svg'

export function BlendIcon({ strokeWidth = 2, r = 6, ...props }: IconProps & { r?: number }) {
  return (
    <Svg {...props} fill="none" stroke="currentColor" strokeWidth={strokeWidth}>
      <circle cx="9" cy="12" r={r} />
      <circle cx="15" cy="12" r={r} />
    </Svg>
  )
}
