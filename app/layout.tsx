import type { Metadata } from 'next'
import Link from '@/components/site-link'
import '@fontsource-variable/vazirmatn'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'طراحی و اجرای کابینت آشپزخانه و بازسازی خانه در تهران و کرج | دنجِ نو', template: '%s | دنجِ نو' },
  description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج. پیش‌فاکتور شفاف، متریال درجه یک و مشاوره تخصصی. تماس: 02147006700',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://denjeno.com',
  },
  openGraph: {
    title: 'طراحی و اجرای کابینت آشپزخانه و بازسازی خانه در تهران و کرج | دنجِ نو',
    description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج. پیش‌فاکتور شفاف و ضمانت کتبی کیفیت.',
    url: 'https://denjeno.com',
    siteName: 'دنجِ نو | Denjeno',
    locale: 'fa_IR',
    type: 'website',
  },
}

const navigation = [
  ['خانه', '/'], ['کابینت آشپزخانه', '/services/kitchen'], ['کمد و فضای ذخیره‌سازی', '/services/wardrobe'],
  ['دکوراسیون داخلی', '/services/bespoke'], ['بازسازی', '/services/renovation'], ['پروژه‌ها', '/#projects'],
  ['ایده‌ها و راهنماها', '/guides'], ['ابزارهای هوشمند', '/#tools'], ['ویژه طراحان', '/for-professionals'],
]

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl"><body>
    <a className="skip" href="#main">رفتن به محتوای اصلی</a>
    <header className="site-header">
      <Link className="brand" href="/"><strong>دنجِ نو</strong><small lang="en" dir="ltr">DENJENO</small></Link>
      <nav className="desktop-nav" aria-label="منوی اصلی">{navigation.map(([title, href]) => <Link key={href} href={href}>{title}</Link>)}</nav>
      <div className="header-actions"><Link href="/guides#search">جست‌وجو</Link><a className="header-phone" href="tel:+982147006700" aria-label="تماس با دنژنو، 02147006700" dir="ltr">02147006700</a><Link className="button small" href="/project-brief">مشاوره طراحی و اجرا</Link></div>
      <details className="mobile-nav"><summary>منو</summary><nav aria-label="منوی موبایل">{navigation.map(([title, href]) => <Link key={href} href={href}>{title}</Link>)}</nav></details>
    </header>
    <main id="main">{children}</main>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HomeAndConstructionBusiness',
          name: 'دنجِ نو | Denjeno',
          url: 'https://denjeno.com',
          telephone: '+982147006700',
          areaServed: ['Tehran', 'Karaj'],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tehran',
            addressCountry: 'IR'
          },
          priceRange: '$$$',
          description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج.'
        })
      }}
    />
    <footer className="section footer"><Link className="brand" href="/"><strong>دنجِ نو</strong><small lang="en">DENJENO</small></Link><p>همان خانه، حسی تازه.</p><nav aria-label="پیوندهایپایانی"><Link href="/#services">خدمات</Link><Link href="/#tools">ابزارها</Link><Link href="/guides">راهنماها</Link><Link href="/for-professionals">همکاری حرفه‌ای</Link><Link href="/project-brief">تعریف پروژه</Link><Link href="/about">دربارهٔ ما</Link><Link href="/privacy">حریم خصوصی</Link><Link href="/terms">شرایط استفاده</Link></nav></footer>
  </body></html>
}
