import { type IconProps, Svg } from './svg'

export function LogoMark(props: IconProps) {
  return (
    <Svg {...props} fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.4" />
      <path d="M10.2 8.8v6.4l5-3.2-5-3.2z" fill="currentColor" />
    </Svg>
  )
}
