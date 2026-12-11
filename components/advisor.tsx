'use client'

import { useState } from 'react'
import Link from '@/components/site-link'
import { Search } from 'lucide-react'
import { guides, searchGuides } from '@/lib/guides'

export function Advisor() {
  const [value, setValue] = useState('')
  const [query, setQuery] = useState('')
  const results = searchGuides(query)
  return <div id="search" className="advisor">
    <form role="search" onSubmit={event => { event.preventDefault(); setQuery(value.trim()) }}>
      <label htmlFor="query">جست‌وجو در راهنماها و سؤال‌های متداول</label>
      <div className="search-row"><input id="query" value={value} onChange={event => setValue(event.target.value)} placeholder="مثلاً رنگ کابینت آشپزخانه کوچک" maxLength={160} required/><button className="button"><Search size={18} aria-hidden/> جست‌وجو</button></div>
    </form>
    <div className="suggestions">{guides.map(guide => <button key={guide.slug} type="button" onClick={() => { setValue(guide.title); setQuery(guide.title) }}>{guide.title}</button>)}</div>
    <div aria-live="polite">{query && (results.length ? <ul className="results">{results.map(guide => <li key={guide.slug}><Link href={'/guides/' + guide.slug}>{guide.title}</Link><p>{guide.answer}</p></li>)}</ul> : <p>نتیجه‌ای پیدا نشد. پرسش کوتاه‌تری وارد کنید یا <Link href="/guides">همهٔ راهنماها</Link> را ببینید.</p>)}</div>
  </div>
}
