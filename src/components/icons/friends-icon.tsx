import { stroke } from './stroke'
import { type IconProps, Svg } from './svg'

export function FriendsIcon({ filled, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Svg {...props} {...stroke()}>
      <circle cx="9" cy="8.5" r="3.5" fill={filled ? 'currentColor' : 'none'} />
      <path
        d={
          filled
            ? 'M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5z'
            : 'M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5'
        }
        fill={filled ? 'currentColor' : 'none'}
      />
      <path d="M16 5.5a3.2 3.2 0 0 1 0 6.2M18 14.8c2 .7 3.2 2.5 3.5 5.2" />
    </Svg>
  )
}
