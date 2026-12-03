import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function VolumeIcon({ muted, ...props }: IconProps & { muted?: boolean }) {
  return (
    <Svg {...props} {...stroke()}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      {muted ? (
        <path d="M16 9.5l5 5M21 9.5l-5 5" />
      ) : (
        <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
      )}
    </Svg>
  )
}
