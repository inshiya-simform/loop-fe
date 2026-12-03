import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function SendIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M21 3L10 14" />
      <path d="M21 3l-7 18-4-7-7-4 18-7z" />
    </Svg>
  )
}
