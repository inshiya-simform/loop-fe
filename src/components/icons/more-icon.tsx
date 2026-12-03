import { type IconProps, Svg } from './svg'

export function MoreIcon(props: IconProps) {
  return (
    <Svg {...props} fill="currentColor">
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </Svg>
  )
}
