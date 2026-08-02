import type { ComponentType } from 'react'

interface PixelIconProps {
  size?: number
  className?: string
}

/** `iconfont.css` (imported globally in index.css) provides `.hn-*` glyph
 * classes rendered via `:before` content in the "iconfont" webfont - the
 * glyph's color comes from `color: currentColor` like normal text, so the
 * existing dark-mode text classes keep working unchanged. */
function createPixelIcon(iconName: string): ComponentType<PixelIconProps> {
  return function PixelIcon({ size = 18, className = '' }: PixelIconProps) {
    return (
      <i
        aria-hidden="true"
        className={`hn ${iconName} not-italic ${className}`}
        style={{ fontSize: size }}
      />
    )
  }
}

export const GridPixelIcon = createPixelIcon('hn-grid-solid')
export const MessagePixelIcon = createPixelIcon('hn-message-solid')
export const UserPixelIcon = createPixelIcon('hn-user-solid')
export const SunPixelIcon = createPixelIcon('hn-sun-solid')
export const MoonPixelIcon = createPixelIcon('hn-moon-solid')
export const ExpandPixelIcon = createPixelIcon('hn-expand-solid')
export const CollapsePixelIcon = createPixelIcon('hn-collapse-solid')
export const ClosePixelIcon = createPixelIcon('hn-times-solid')
export const FolderPixelIcon = createPixelIcon('hn-folder-solid')
export const ImagePixelIcon = createPixelIcon('hn-image-solid')
export const FilePixelIcon = createPixelIcon('hn-receipt-solid')
export const CodePixelIcon = createPixelIcon('hn-code-solid')
export const EnvelopePixelIcon = createPixelIcon('hn-envelope-solid')
export const GitHubPixelIcon = createPixelIcon('hn-github')
export const LinkedInPixelIcon = createPixelIcon('hn-linkedin')
export const InstagramPixelIcon = createPixelIcon('hn-instagram')
export const FacebookPixelIcon = createPixelIcon('hn-facebook-round')
export const RefreshPixelIcon = createPixelIcon('hn-refresh-solid')
export const ExplorerPixelIcon = createPixelIcon('hn-folder-open-solid')
export const SearchPixelIcon = createPixelIcon('hn-search-solid')
export const SourceControlPixelIcon = createPixelIcon('hn-branch-solid')
export const ChevronRightPixelIcon = createPixelIcon('hn-angle-right-solid')
export const ChevronDownPixelIcon = createPixelIcon('hn-angle-down-solid')
export const MenuPixelIcon = createPixelIcon('hn-bars-solid')

/** No "terminal" glyph exists in the installed icon font - this is the one
 * intentional exception to the createPixelIcon pattern, a plain text glyph
 * sized/styled like the other icon components instead of new art. */
export function TerminalPixelIcon({ size = 18, className = '' }: PixelIconProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block font-sans leading-none ${className}`}
      style={{ fontSize: size }}
    >
      &gt;_
    </span>
  )
}
