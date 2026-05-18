'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav({ ctaHref = '#cta', ctaLabel = 'Start writing' }: { ctaHref?: string; ctaLabel?: string }) {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Home' },
    { href: '/product', label: 'Product' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/stories', label: 'Stories' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav>
      <Link href="/" className="nlogo">
        Stackr<span>.</span>
      </Link>
      <ul className="nlinks">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={pathname === href ? 'active' : ''}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={ctaHref} className="ncta">
        {ctaLabel}
      </Link>
    </nav>
  )
}
