import type { Metadata } from 'next'
import Link from '@/components/site-link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { services } from '@/lib/catalog'
import { asset } from '@/lib/asset'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const current = services.find(item => item.slug === slug)
  return { title: current?.name, description: current?.detail }
}

export default async function Service({ params }: Props) {
  const { slug } = await params
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()
  return <section className="section split"><div><Link href="/#services">خدمات خانه</Link><h1>{service.name}</h1><p className="lead">{service.detail}</p><div className="actions"><Link className="button" href={'/project-brief?service=' + service.slug}>تعریف پروژه</Link><Link className="button outline" href={'/guides/' + (slug === 'renovation' ? 'budget-update' : 'cabinet-material')}>راهنمای مرتبط</Link></div></div>
    <figure><div className="service-photo"><Image src={asset('/interiors/' + (slug === 'renovation' ? 'bespoke' : slug) + '.webp')} alt={service.name} fill sizes="(max-width: 800px) 100vw, 50vw"/></div><figcaption>تصویر مفهومی طراحی</figcaption></figure>
  </section>
}
