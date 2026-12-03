import { cn } from 'cn'

type Art = { bg: string; sun: string }

/** The design's placeholder "video": sky, sun and two dark hills. Shown behind the player. */
export function ReelArt({ art, className }: { art: Art; className?: string }) {
  return (
    <div className={cn('absolute inset-0', className)} style={{ background: art.bg }}>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 390 768"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="270" cy="250" r="90" fill={art.sun} />
        <path
          d="M0 520 C 90 440, 170 470, 240 510 S 360 470, 390 450 L390 768 L0 768 Z"
          fill="#000"
          fillOpacity="0.28"
        />
        <path
          d="M0 600 C 120 540, 220 600, 390 560 L390 768 L0 768 Z"
          fill="#000"
          fillOpacity="0.38"
        />
      </svg>
    </div>
  )
}

/** Small thumbnail version used in grids: colour block with a sun disc and a shaded footer. */
export function Thumb({
  art,
  sunSize,
  sunRight,
  sunTop,
  shade = '0',
  shadeOpacity = 0.25,
  className,
  children,
}: {
  art: Art
  sunSize: number
  sunRight: number
  sunTop: number
  /** height of the dark footer (CSS length); '0' to hide */
  shade?: string
  shadeOpacity?: number
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn('relative overflow-hidden', className)} style={{ background: art.bg }}>
      <span
        className="absolute rounded-full"
        style={{
          width: sunSize,
          height: sunSize,
          right: sunRight,
          top: sunTop,
          background: art.sun,
        }}
      />
      {shade !== '0' && (
        <span
          className="absolute inset-x-0 bottom-0 bg-black"
          style={{ height: shade, opacity: shadeOpacity }}
        />
      )}
      {children}
    </div>
  )
}
