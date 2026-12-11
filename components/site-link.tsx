import type { ComponentProps } from 'react'
import Link from 'next/link'
import { asset } from '@/lib/asset'

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string }

export default function SiteLink({ href, ...props }: Props) {
  if ((process.env.NEXT_PUBLIC_PAGES_EXPORT === '1' || process.env.NEXT_PUBLIC_PAGES_BASE_PATH) && href.startsWith('/') && !href.startsWith('//')) {
    const boundary = href.search(/[?#]/)
    const path = boundary === -1 ? href : href.slice(0, boundary)
    const suffix = boundary === -1 ? '' : href.slice(boundary)
    const directory = path.endsWith('/') ? path : path + '/'
    return <a {...props} href={asset(directory) + suffix}/>
  }
  return <Link {...props} href={href}/>
}
