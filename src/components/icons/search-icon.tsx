import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function SearchIcon({ strokeWidth = 2.2, ...props }: IconProps) {
  return (
    <Svg {...props} {...stroke(Number(strokeWidth))}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </Svg>
  )
}
