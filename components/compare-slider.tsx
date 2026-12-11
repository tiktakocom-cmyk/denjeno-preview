'use client'

import Image from 'next/image'
import { useState } from 'react'
import { asset } from '@/lib/asset'

export function CompareSlider() {
  const [position, setPosition] = useState(50)
  return <figure className="compare">
    <div className="compare-frame">
      <Image src={asset('/interiors/kitchen.webp')} alt="طرح مفهومی پس از تغییر با چوب طبیعی و سنگ روشن" fill sizes="(max-width: 800px) 100vw, 1100px"/>
      <div className="compare-before" style={{ clipPath: 'inset(0 ' + (100 - position) + '% 0 0)' }}>
        <Image src={asset('/interiors/before.webp')} alt="آشپزخانهٔ مفهومی پیش از تغییر با کابینت تیره" fill sizes="(max-width: 800px) 100vw, 1100px"/>
      </div>
      <span className="compare-line" style={{ left: position + '%' }} aria-hidden/>
      <span className="before-label">پیش از تغییر</span><span className="after-label">طرح پیشنهادی</span>
    </div>
    <label htmlFor="compare-range">موقعیت جداکنندهٔ پیش و پس از تغییر</label>
    <input type="range" min="0" max="100" id="compare-range" value={position} onChange={event => setPosition(Number(event.target.value))} dir="ltr"/>
    <figcaption>تصویر مفهومی بازطراحی</figcaption>
  </figure>
}
