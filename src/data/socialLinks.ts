import type { ComponentType } from 'react'
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si'
import {
  EnvelopePixelIcon,
  FacebookPixelIcon,
  GitHubPixelIcon,
  InstagramPixelIcon,
  LinkedInPixelIcon,
} from '../components/icons/pixelIcons'

export interface SocialLink {
  label: string
  href: string
  icon: ComponentType<{ size?: number; className?: string }>
}

export const socialLinks: SocialLink[] = [
  {
    label: 'GeeksforGeeks',
    href: 'https://www.geeksforgeeks.org/profile/achyutananda_sahoo',
    icon: SiGeeksforgeeks,
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Achyutananda_Sahoo/',
    icon: SiLeetcode,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/achyutananda-sahoo/',
    icon: LinkedInPixelIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/achyutananda_sahoo/',
    icon: InstagramPixelIcon,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Sahoo-Achyutananda',
    icon: GitHubPixelIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/YOUR_FACEBOOK_HANDLE',
    icon: FacebookPixelIcon,
  },
  {
    label: 'Gmail',
    href: 'mailto:sahoo.official.work@gmail.com',
    icon: EnvelopePixelIcon,
  },
]
