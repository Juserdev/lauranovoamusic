import { social_config } from "../config/create_social_content.config"

/**
 * Creates the social media links container with accessible icon hyperlinks.
 */
export function create_social_content(): HTMLDivElement {
  const social_container = document.createElement('div')
  social_container.classList.add(social_config.container.class)

  for (const item of social_config.links) {
    const link = document.createElement('a')
    link.classList.add(item.a.class.common, item.a.class.specific)
    link.href = item.a.href
    link.target = item.a.target
    link.rel = item.a.rel
    link.setAttribute('aria-label', item.a.ariaLabel)

    const icon = document.createElement('img')
    icon.classList.add(item.icon.class.common, item.icon.class.specific)
    icon.src = item.icon.src
    icon.alt = item.icon.alt

    link.append(icon)
    social_container.append(link)
  }

  return social_container
}
