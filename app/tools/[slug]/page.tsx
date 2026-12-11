import type { Metadata } from 'next'
import Link from '@/components/site-link'
import { notFound } from 'next/navigation'
import { CabinetComparison, MaterialSelector } from '@/components/project'
import { tools } from '@/lib/tools'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => tools.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tool = tools.find(item => item.slug === slug)
  return { title: tool?.name, description: tool?.detail }
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params
  const tool = tools.find(item => item.slug === slug)
  if (!tool) notFound()
  return <section className="section narrow"><Link href="/#tools">ابزارهای تصمیم‌گیری</Link><h1>{tool.name}</h1><p>{tool.detail}</p>
    {slug === 'material-selector' && <MaterialSelector/>}
    {slug === 'cabinet-comparison' && <CabinetComparison/>}
    {!tool.available && <><p className="status">در حال توسعه</p>{slug === 'kitchen-cost-calculator' && <><p>برای برآورد هزینه، طول کابینت زمینی و دیواری، جنس نما و صفحه، یراق‌آلات، شهر و دامنهٔ نصب را جداگانه مشخص کنید.</p><p>محاسبهٔ آنلاین پس از تأیید داده‌های قیمت فعال می‌شود.</p><Link className="text-link" href="/guides/kitchen-cost">راهنمای آماده‌سازی برآورد</Link></> }<p><Link className="button" href="/project-brief">آماده‌سازی پروندهٔ پروژه</Link></p></>}
  </section>
}
