import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function AddPersonIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="10" cy="8.5" r="3.5" />
      <path d="M3.5 20c.6-3.4 3.2-5.5 6.5-5.5 1.4 0 2.6.4 3.6 1M18 14v6M15 17h6" />
    </Svg>
  )
}
