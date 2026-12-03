import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function UploadIcon(props: IconProps) {
  return (
    <Svg {...props} {...stroke(2.2)}>
      <path d="M12 16V4M7 9l5-5 5 5M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </Svg>
  )
}
