import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function LockIcon({ strokeWidth = 2, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </Svg>
  )
}
