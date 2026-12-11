import Image from 'next/image'
import Link from '@/components/site-link'
import { ArrowLeft, Box, PanelsTopLeft, Ruler, SwatchBook, ListChecks, Shapes } from 'lucide-react'
import { Advisor } from '@/components/advisor'
import { CompareSlider } from '@/components/compare-slider'
import { services } from '@/lib/catalog'
import { guides } from '@/lib/guides'
import { tools } from '@/lib/tools'
import { asset } from '@/lib/asset'

const steps = ['شناخت نیازها و بودجه', 'مشاوره تخصصی', 'طراحی و انتخاب متریال', 'ساخت سفارشی', 'نصب، تحویل و پشتیبانی']
const icons = [Ruler, SwatchBook, PanelsTopLeft, Shapes, ListChecks, Box]
const serviceSymbols = [PanelsTopLeft, Box, Shapes, ListChecks, Ruler, SwatchBook]

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">همان خانه، حسی تازه.</p><h1>طراحی و اجرای کابینت آشپزخانه و بازسازی در تهران و کرج</h1><p>از طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی کامل خانه در تهران و کرج، با پیش‌فاکتور شفاف، متریال درجه یک (هایگلاس، ممبران، پلی‌اورتان) و ضمانت کتبی کیفیت.</p>
        <div className="actions"><Link className="button" href="/project-brief">شروع طراحی خانه‌ام <ArrowLeft size={18} aria-hidden/></Link><Link className="button outline" href="/tools/kitchen-cost-calculator">برآورد هزینه پروژه</Link></div>
        <ul className="values"><li>طراحی اختصاصی</li><li>ساخت سفارشی</li><li>اجرای تخصصی</li></ul>
      </div>
      <figure className="hero-photo"><Image src={asset('/interiors/kitchen.webp')} alt="آشپزخانه‌ با کابینت بلوطی، جزیرهٔ سنگ روشن و نور روز در تهران و کرج" fill sizes="(max-width: 800px) 100vw, 55vw" preload/><figcaption>تصویر مفهومی طراحی</figcaption></figure>
    </section>
    <section className="section search-section"><h2>برای خانه‌تان چه سؤالی دارید؟</h2><p>پاسخ سؤال‌هایتان درباره طراحی، متریال، هزینه و بازسازی را پیدا کنید.</p><Advisor/></section>
    <section className="section" id="services"><h2>خانه‌تان را دوباره تصور کنید.</h2><div className="grid">{services.slice(0, 6).map((service, index) => {
      const Icon = serviceSymbols[index]
      return <Link href={'/services/' + service.slug} key={service.slug} className="service">
        <div className="service-photo"><Image src={asset('/interiors/' + service.slug + '.webp')} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"/></div>
        <div className="card-copy"><Icon size={21} aria-hidden/><h3>{service.name}</h3><p>{service.detail.split('. ')[0]}.</p><span className="text-link">مشاهده خدمت <ArrowLeft size={17} aria-hidden/></span></div>
      </Link>
    })}</div></section>
    <section className="section tint" id="tools"><h2>قبل از سفارش، انتخاب آگاهانه‌تری داشته باشید.</h2><div className="grid">{tools.map((tool, index) => {
      const Icon = icons[index]
      return <article className="tool" key={tool.slug}><Icon size={24} aria-hidden/><h3>{tool.name}</h3><p>{tool.detail}</p>{tool.available ? <Link className="text-link" href={'/tools/' + tool.slug}>باز کردن ابزار <ArrowLeft size={17} aria-hidden/></Link> : <span className="status">در حال توسعه</span>}</article>
    })}</div></section>
    <section className="section" id="projects"><h2>گاهی تغییر یک فضا، زندگی را تغییر می‌دهد.</h2><CompareSlider/></section>
    <section className="section tint split"><div><h2>زیبایی، زمانی ارزشمند است که بتوان به اجرای آن اعتماد کرد.</h2><p>پیش از توافق، مشخصات متریال و یراق، شیوهٔ پرداخت، برنامهٔ تحویل و شرایط ضمانت را در پیشنهاد و قرارداد بررسی کنید.</p><Link className="text-link" href="/guides/review-quote">چک‌لیست بررسی پیش‌فاکتور <ArrowLeft size={17} aria-hidden/></Link></div><div className="trust"><h3>مواردی که پیش از قرارداد بررسی می‌شوند</h3><ul><li>نمونهٔ متریال و جزئیات اتصال</li><li>ابعاد، نقشه و فهرست اقلام</li><li>دامنهٔ نصب، کنترل کیفیت و تحویل</li><li>تعهدات مکتوب و پشتیبانی</li></ul></div></section>
    <section className="section"><h2>از رؤیای شما تا واقعیت</h2><ol className="timeline">{steps.map(step => <li key={step}>{step}</li>)}</ol></section>
    <section className="section professional"><div><h2>شما طراحی کنید، ما به واقعیت تبدیل می‌کنیم.</h2><p>مسیر همکاری برای معماران و طراحان داخلی</p></div><Link className="button light" href="/for-professionals">مسیر همکاری <ArrowLeft size={18} aria-hidden/></Link></section>
    <section className="section"><h2>ایده‌ها و راهنماها</h2><div className="grid">{guides.slice(0, 3).map(guide => <article className="tool" key={guide.slug}><h3><Link href={'/guides/' + guide.slug}>{guide.title}</Link></h3><p>{guide.answer}</p></article>)}</div><Link className="text-link" href="/guides">همهٔ راهنماها <ArrowLeft size={17} aria-hidden/></Link></section>
    <section className="section tint split"><div><h2>سؤال‌های متداول</h2>{guides.slice(3).map(guide => <details key={guide.slug}><summary>{guide.title}</summary><p>{guide.answer}</p><Link href={'/guides/' + guide.slug}>ادامهٔ راهنما</Link></details>)}</div><div><h2>پروژهٔ خانه‌تان را تعریف کنید.</h2><p>نیازها، ابعاد تقریبی و انتخاب‌های اولیه را در یک پرونده نگه دارید.</p><Link className="button" href="/project-brief">شروع تعریف پروژه <ArrowLeft size={18} aria-hidden/></Link></div></section>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: guides.map(g => ({
            '@type': 'Question',
            name: g.title,
            acceptedAnswer: {
              '@type': 'Answer',
              text: g.answer + ' (تماس مشاوره: 02147006700 - خدمت‌رسانی در تهران و کرج)'
            }
          }))
        })
      }}
    />
  </>
}
