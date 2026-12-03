import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function AlertCircleIcon({ strokeWidth = 2.2, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5v.5" />
    </Svg>
  )
}
