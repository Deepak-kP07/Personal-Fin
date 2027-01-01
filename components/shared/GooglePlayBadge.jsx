import { PLAY_STORE_URL } from '@/lib/constants/links'

// Google's official "Get it on Google Play" badge (public/google-play-badge.png, transparent
// padding cropped off), used unmodified as Google's badge guidelines require. Callers hide it
// inside the native app themselves — there's nothing to download when you're already in it.
export function GooglePlayBadge({ className = '' }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get it on Google Play"
      className={`inline-block rounded-[10px] transition hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300/50 ${className}`}
    >
      <img src="/google-play-badge.png" alt="Get it on Google Play" width={141} height={42} className="h-[42px] w-auto" />
    </a>
  )
}
