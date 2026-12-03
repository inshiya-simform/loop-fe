import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function RetryIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.4)}>
      <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />
    </Svg>
  )
}
