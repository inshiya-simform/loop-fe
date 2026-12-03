import { MobileFeed } from '@/features/reels/components/mobile-feed'
import { WebFeed } from '@/features/reels/components/web-feed'
import { useIsDesktop } from '@/hooks/use-media-query'

export default function ReelsPage() {
  return useIsDesktop() ? <WebFeed /> : <MobileFeed />
}
