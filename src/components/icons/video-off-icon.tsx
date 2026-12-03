import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function VideoOffIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M10 9.5v5l4-2.5z" fill="currentColor" />
      <path d="M3 3l18 18" stroke="#FF8A80" />
    </Svg>
  )
}
