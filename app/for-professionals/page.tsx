import Link from '@/components/site-link'

export const metadata = { title: 'همکاری با طراحان و معماران' }

export default function Professionals() {
  return <section className="section narrow"><h1>شما طراحی کنید، ما به واقعیت تبدیل می‌کنیم.</h1><p className="lead">برای بررسی امکان همکاری، اطلاعات فنی پروژه را آماده کنید. دامنهٔ همکاری پس از بررسی طرح تعیین می‌شود.</p><h2>چه چیزهایی برای بررسی اولیه لازم است؟</h2><ul><li>پلان اندازه‌گذاری‌شده و نماهای اصلی</li><li>مشخصات اولیهٔ متریال و یراق</li><li>محدودهٔ ساخت، نصب و زمان‌بندی پیشنهادی</li></ul><Link className="button" href="/project-brief?audience=professional">آماده‌سازی پروندهٔ همکاری</Link></section>
}
