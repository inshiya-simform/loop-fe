import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function BackIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.2)}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  )
}
