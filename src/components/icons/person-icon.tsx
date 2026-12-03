import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function PersonIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5" />
    </Svg>
  )
}
