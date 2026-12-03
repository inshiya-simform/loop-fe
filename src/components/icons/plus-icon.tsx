import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function PlusIcon({ strokeWidth = 2.6, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  )
}
