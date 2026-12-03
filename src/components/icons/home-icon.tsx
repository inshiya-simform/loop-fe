import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function HomeIcon({ filled, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Svg {...props} {...(filled ? { fill: 'currentColor' } : stroke())}>
      <path d="M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z" />
    </Svg>
  )
}
