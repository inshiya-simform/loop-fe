import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function HideUserIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6M16 17l5 5M21 17l-5 5" />
    </Svg>
  )
}
