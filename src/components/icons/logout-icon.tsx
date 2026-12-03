import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function LogoutIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M10 16l-4-4 4-4M6 12h10" />
    </Svg>
  )
}
