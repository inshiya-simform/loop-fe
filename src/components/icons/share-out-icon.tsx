import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function ShareOutIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M12 3v12M7.5 7.5L12 3l4.5 4.5" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </Svg>
  )
}
