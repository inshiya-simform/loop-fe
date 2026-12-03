import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function CheckIcon({ strokeWidth = 3, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  )
}
