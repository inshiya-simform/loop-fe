import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function FlagIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M5 21V4h11l-1.5 4L16 12H5" />
    </Svg>
  )
}
