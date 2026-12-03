import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.4)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  )
}
