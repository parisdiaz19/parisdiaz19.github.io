import { navLinks, site } from '../content'
import { homeSection } from '../route'

export function Nav() {
  return (
    <nav>
      <a className="wordmark" href={homeSection('#top')}>
        {site.name}
      </a>
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={homeSection(link.href)}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
