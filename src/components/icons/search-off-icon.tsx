import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function SearchOffIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4M8.5 13.5l5-5M13.5 13.5l-5-5" />
    </Svg>
  )
}
