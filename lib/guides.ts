export const guides = [
  { slug: 'membrane-or-gloss', title: 'کابینت ممبران بهتر است یا هایگلاس؟', tags: 'روکش براق مات کلاسیک', answer: 'برای درهای ابزارخورده، ممبران گزینهٔ قابل بررسی است. برای نمای صاف و بازتاب نور، هایگلاس را بررسی کنید.', detail: 'نمونه‌ها را زیر نور آشپزخانه ببینید. محل اجاق، کیفیت چسب و آب‌بندی لبه‌ها می‌تواند انتخاب را تغییر دهد.', tool: 'cabinet-comparison' },
  { slug: 'kitchen-cost', title: 'هزینه کابینت آشپزخانه چقدر است؟', tags: 'قیمت محاسبه برآورد نصب تومان', answer: 'برای برآورد، طول کابینت زمینی و دیواری، صفحه، یراق‌آلات و نصب باید جداگانه مشخص شوند.', detail: 'از فروشنده بخواهید واحد اندازه‌گیری و موارد خارج از قیمت را مکتوب کند. تعداد کشوها و قطعات خاص می‌تواند دو پیشنهاد ظاهراً مشابه را متفاوت کند.', tool: 'kitchen-cost-calculator' },
  { slug: 'small-kitchen', title: 'برای آشپزخانه کوچک چه رنگی مناسب است؟', tags: 'سفید روشن نور رنگ آشپزخانه‌های کوچک', answer: 'زمینهٔ روشن و اختلاف رنگ کمتر میان دیوار و کابینت می‌تواند فضا را یکپارچه‌تر نشان دهد.', detail: 'رنگ نمونه را کنار کف و صفحه، در نور روز و شب ببینید. محل نور زیر کابینت روی دید سطح کار اثر دارد.', tool: 'material-selector' },
  { slug: 'budget-update', title: 'با بودجه محدود چگونه آشپزخانه‌ام را تغییر بدهم؟', tags: 'بازسازی بودجه کم اقتصادی', answer: 'اگر بدنه سالم است، ابتدا تغییر دستگیره، نور و نما را بررسی کنید.', detail: 'نم‌زدگی، لقی اتصالات و تراز نبودن بدنه می‌تواند هزینهٔ تغییر ظاهری را بالا ببرد. قبل از سفارش، سلامت بدنه را بررسی کنید.', tool: 'material-selector' },
  { slug: 'cabinet-material', title: 'بهترین متریال کابینت چیست؟', tags: 'ام دی اف MDF چوب پلی اورتان نگهداری دوام', answer: 'متریال را بر اساس محل استفاده، شکل نما و شیوهٔ نگهداری انتخاب کنید.', detail: 'برای اطراف سینک، جزئیات آب‌بندی و لبه‌ها را از مجری بپرسید. جنس بدنه، جنس نما و نوع پوشش باید جداگانه در پیشنهاد مشخص شوند.', tool: 'cabinet-comparison' },
  { slug: 'review-quote', title: 'چگونه پیش‌فاکتور کابینت را بررسی کنم؟', tags: 'پیش فاکتور قرارداد ضمانت یراق فاکتور', answer: 'متریال، مقدار، واحد، یراق‌آلات، نصب و ضمانت را ردیف‌به‌ردیف تطبیق دهید.', detail: 'نام سازنده و مدل یراق، مشخصات صفحه، موعد تحویل و روش قیمت‌گذاری تغییرات را مکتوب بخواهید.', tool: 'quote-audit' },
]

export function normalize(text: string) {
  return text.normalize('NFKC').toLowerCase()
    .replace(/ي|ى/g, 'ی').replace(/ك/g, 'ک').replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

export function searchGuides(query: string) {
  const normalized = normalize(query)
  if (!normalized) return []
  const words = normalized.split(' ').filter(word => word.length > 1)
  return guides.map(guide => {
    const title = normalize(guide.title)
    const content = normalize([guide.tags, guide.answer, guide.detail].join(' '))
    const compact = (value: string) => value.replaceAll(' ', '')
    const phrase = compact(title).includes(compact(normalized)) ? 12 : 0
    const score = words.reduce((sum, word) => sum + (title.includes(word) ? 3 : content.includes(word) ? 1 : 0), phrase)
    return { guide, score }
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score).map(item => item.guide)
}
