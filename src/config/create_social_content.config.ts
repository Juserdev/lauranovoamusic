import type { Social_Config } from "../types/container-general.types"
import { imgs } from "./imgs.config"

export const social_config = {
  container: {
    class: 'social-container'
  },
  links: [
    {
      a: {
        class: {
          common: 'social-link',
          specific: 'social-instagram'
        },
        href: 'https://www.instagram.com/lauranovoamusic/',
        target: '_blank',
        rel: 'noopener noreferrer',
        ariaLabel: 'Instagram de Laura Novoa Music'
      },
      icon: {
        class: {
          common: 'icons',
          specific: 'icon-instagram'
        },
        src: imgs.instagram,
        alt: 'Instagram'
      }
    },
    {
      a: {
        class: {
          common: 'social-link',
          specific: 'social-facebook'
        },
        href: 'https://www.facebook.com/p/Laura-Novoa-Violinista-100082767642595/',
        target: '_blank',
        rel: 'noopener noreferrer',
        ariaLabel: 'Facebook de Laura Novoa Violinista'
      },
      icon: {
        class: {
          common: 'icons',
          specific: 'icon-facebook'
        },
        src: imgs.facebook,
        alt: 'Facebook'
      }
    }
  ]
} as const satisfies Social_Config
