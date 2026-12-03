import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function MoonIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.2)}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </Svg>
  )
}
