import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function CameraIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <rect x="3" y="6" width="13" height="12" rx="3" />
      <path d="M16 10.5l5-3v9l-5-3z" />
    </Svg>
  )
}
