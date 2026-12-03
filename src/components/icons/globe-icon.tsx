import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function GlobeIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </Svg>
  )
}
