import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function ChevronUpIcon({ strokeWidth = 2.4, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <path d="M6 15l6-6 6 6" />
    </Svg>
  )
}
