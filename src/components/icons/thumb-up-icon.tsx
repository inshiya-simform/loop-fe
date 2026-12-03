import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function ThumbUpIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M7 10.5V20H4v-9.5zM7 10.5l4-7c1.6 0 2.6 1.2 2.3 2.8L12.7 9H18a2 2 0 0 1 2 2.3l-1.2 6.9A2 2 0 0 1 16.8 20H7" />
    </Svg>
  )
}
