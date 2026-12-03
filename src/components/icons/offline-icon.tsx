import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function OfflineIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.2)}>
      <path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" />
      <circle cx="12" cy="19" r="1" fill="currentColor" />
      <path d="M3 3l18 18" />
    </Svg>
  )
}
