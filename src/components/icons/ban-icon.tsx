import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function BanIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 6l12 12" />
    </Svg>
  )
}
