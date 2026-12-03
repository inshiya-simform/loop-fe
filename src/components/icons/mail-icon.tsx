import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </Svg>
  )
}
