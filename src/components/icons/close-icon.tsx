import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function CloseIcon({ strokeWidth = 2.4, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  )
}
