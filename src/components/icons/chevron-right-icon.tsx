import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.2)}>
      <path d="M9 5l7 7-7 7" />
    </Svg>
  )
}
