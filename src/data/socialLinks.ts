import type { IconType } from 'react-icons'
import { SiFacebook, SiGeeksforgeeks, SiGithub, SiGmail, SiInstagram, SiLeetcode } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'

export interface SocialLink {
  label: string
  href: string
  icon: IconType
}

export const socialLinks: SocialLink[] = [
  {
    label: 'GeeksforGeeks',
    href: 'https://www.geeksforgeeks.org/user/achu23022002/',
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
    icon: FaLinkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/YOUR_INSTAGRAM_HANDLE/',
    icon: SiInstagram,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Sahoo-Achyutananda',
    icon: SiGithub,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/YOUR_FACEBOOK_HANDLE',
    icon: SiFacebook,
  },
  {
    label: 'Gmail',
    href: 'mailto:your.email@gmail.com',
    icon: SiGmail,
  },
]
