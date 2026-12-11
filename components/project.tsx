'use client'

import Link from '@/components/site-link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useState, useSyncExternalStore } from 'react'
import { colors, materials, services } from '@/lib/catalog'

const preferenceKey = 'denjeno-preferences-v1'
const draftKey = 'denjeno-brief-v1'

function readRecord(key: string): Record<string, string> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '{}')
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return Object.fromEntries(Object.entries(value).filter(([, value]) => typeof value === 'string'))
    }
  } catch { /* Storage can be unavailable in private or restricted contexts. */ }
  return {}
}

export function MaterialSelector() {
  const [material, setMaterial] = useState(materials[0].name)
  const [color, setColor] = useState(colors[0].name)
  const [status, setStatus] = useState('')
  const selected = materials.find(item => item.name === material)!
  return <form onSubmit={event => {
    event.preventDefault()
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({ material, color }))
      setStatus('انتخاب‌ها در این مرورگر ذخیره شدند.')
    } catch { setStatus('ذخیره در این مرورگر ممکن نیست.') }
  }}><fieldset><legend>متریال نما</legend><div className="suggestions">{materials.map(item => <label className="option" key={item.name}><input type="radio" name="material" checked={material === item.name} onChange={() => { setMaterial(item.name); setStatus('') }}/>{item.name}</label>)}</div></fieldset>
    <p><strong>{selected.name}</strong>، {selected.look}. {selected.care}.</p>
    <fieldset><legend>نمونهٔ رنگ</legend><div className="suggestions">{colors.map(item => <label className="option" key={item.name}><input type="radio" name="color" checked={color === item.name} onChange={() => { setColor(item.name); setStatus('') }}/><span className="swatch" style={{ background: item.hex }} aria-hidden/>{item.name}</label>)}</div></fieldset>
    <p>رنگ نمایشگر تقریبی است. نمونهٔ فیزیکی را در نور محل بررسی کنید.</p>
    <div className="actions"><button className="button">ذخیرهٔ انتخاب‌ها</button><Link className="button outline" href="/project-brief">رفتن به پروندهٔ پروژه</Link></div><p role="status">{status}</p>
  </form>
}

export function CabinetComparison() {
  const [names, setNames] = useState(materials.map(item => item.name))
  return <><fieldset><legend>متریال‌های قابل مقایسه</legend><div className="suggestions">{materials.map(item => <label className="option" key={item.name}><input type="checkbox" checked={names.includes(item.name)} onChange={event => setNames(event.target.checked ? [...names, item.name] : names.filter(name => name !== item.name))}/>{item.name}</label>)}</div></fieldset>
    {names.length ? <div className="table-scroll" tabIndex={0} role="region" aria-label="جدول مقایسهٔ متریال"><table><caption>مقایسهٔ ویژگی‌های عمومی نماهای کابینت</caption><thead><tr>{['متریال', 'ظاهر', 'نگهداری', 'رطوبت', 'ترمیم'].map(title => <th key={title} scope="col">{title}</th>)}</tr></thead><tbody>{materials.filter(item => names.includes(item.name)).map(item => <tr key={item.name}><th scope="row">{item.name}</th><td>{item.look}</td><td>{item.care}</td><td>{item.moisture}</td><td>{item.repair}</td></tr>)}</tbody></table></div> : <p role="status">دست‌کم یک متریال را برای نمایش انتخاب کنید.</p>}
    <p>برای سنجش مقاومت و دوام، برگهٔ فنی سازنده و جزئیات اجرا را بررسی کنید.</p><Link className="button" href="/tools/material-selector">انتخاب رنگ و متریال</Link></>
}

const allowedNeeds = ['فضای ذخیره‌سازی بیشتر', 'نوسازی ظاهر', 'چیدمان کاربردی‌تر', 'طراحی از ابتدا']
const allowedStyles = ['مدرن', 'نئوکلاسیک', 'کلاسیک', 'هنوز انتخاب نکرده‌ام']
const numbers = (text: string) => text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15)).replace('٫', '.')
const subscribe = () => () => {}

export function ProjectBrief() {
  return <Suspense fallback={<h1>پروژهٔ خانه‌تان را تعریف کنید.</h1>}><ProjectBriefContent/></Suspense>
}

function ProjectBriefContent() {
  const params = useSearchParams()
  const service = params.get('service') ?? ''
  const professional = params.get('audience') === 'professional'
  const ready = useSyncExternalStore(subscribe, () => true, () => false)
  return <><h1>{professional ? 'پروندهٔ همکاری حرفه‌ای' : 'پروژهٔ خانه‌تان را تعریف کنید.'}</h1>{ready ? <BriefForm key={service + ':' + professional} service={service} professional={professional}/> : <p role="status">در حال آماده‌سازی پرونده…</p>}</>
}

function BriefForm({ service, professional }: { service: string; professional: boolean }) {
  const [draft] = useState<Record<string, string>>(() => ({ ...readRecord(draftKey), ...(service ? { service } : {}) }))
  const [preferences] = useState(() => readRecord(preferenceKey))
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  return <>
    <p>این پرونده فقط در همین مرورگر ذخیره می‌شود. ثبت درخواست آنلاین در نسخهٔ فعلی فعال نیست.</p>
    {preferences.material && <p className="callout">انتخاب ذخیره‌شدهٔ شما، {preferences.material} با رنگ {preferences.color}.</p>}
    <form className="brief" noValidate onSubmit={event => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const value = (field: string) => String(data.get(field) ?? '').trim()
      const selectedService = value('service')
      const need = value('need')
      const style = value('style')
      const length = numbers(value('length'))
      const width = numbers(value('width'))
      const budget = numbers(value('budget'))
      const validMeasure = (measurement: string) => /^\d{1,3}(\.\d{1,2})?$/.test(measurement) && Number(measurement) > 0
      setMessage('')
      if (!services.some(item => item.slug === selectedService) || !allowedNeeds.includes(need)) {
        setError('خدمت و نیاز اصلی پروژه را انتخاب کنید.')
        return
      }
      if ((length && !validMeasure(length)) || (width && !validMeasure(width)) || (budget && !/^[1-9]\d{0,11}$/.test(budget))) {
        setError('ابعاد را به متر و بودجه را به تومان، با عدد مثبت وارد کنید.')
        return
      }
      setError('')
      try {
        const updated = { service: selectedService, need, style: allowedStyles.includes(style) ? style : '', length, width, budget, audience: professional ? 'professional' : 'home', material: preferences.material ?? '', color: preferences.color ?? '' }
        localStorage.setItem(draftKey, JSON.stringify(updated))
        setMessage('پیش‌نویس پروژه در این مرورگر ذخیره شد.')
      } catch { setError('ذخیره در این مرورگر ممکن نیست.') }
    }}>
      <label>خدمت موردنظر<select name="service" required defaultValue={draft.service ?? service}><option value="">انتخاب کنید</option>{services.map(item => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select></label>
      <label>نیاز اصلی<select name="need" required defaultValue={draft.need}><option value="">انتخاب کنید</option>{allowedNeeds.map(item => <option key={item}>{item}</option>)}</select></label>
      <label>سبک دلخواه<select name="style" defaultValue={draft.style}><option value="">انتخاب کنید</option>{allowedStyles.map(item => <option key={item}>{item}</option>)}</select></label>
      <label>طول تقریبی، متر<input name="length" inputMode="decimal" maxLength={7} defaultValue={draft.length}/></label>
      <label>عرض تقریبی، متر<input name="width" inputMode="decimal" maxLength={7} defaultValue={draft.width}/></label>
      <label>بودجهٔ تقریبی، تومان<input name="budget" inputMode="numeric" maxLength={12} defaultValue={draft.budget}/></label>
      <div className="actions"><button className="button">ذخیرهٔ پیش‌نویس</button><Link className="button outline" href="/tools/material-selector">انتخاب متریال</Link></div>
      {error && <p role="alert" className="error">{error}</p>}<p role="status">{message}</p>
    </form>
  </>
}
