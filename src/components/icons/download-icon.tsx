import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function DownloadIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14" />
    </Svg>
  )
}
