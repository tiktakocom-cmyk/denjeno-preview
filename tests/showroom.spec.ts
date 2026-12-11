import { expect, test } from '@playwright/test'

test('service and professional intake, with local validation and no lead fields', async ({ page }) => {
  await page.goto('/')
  await page.locator('#services').getByRole('link', { name: /کابینت آشپزخانه/ }).click()
  await expect(page).toHaveURL(/\/services\/kitchen$/)
  await page.getByRole('main').getByRole('link', { name: 'تعریف پروژه', exact: true }).click()
  await expect(page).toHaveURL(/\/project-brief\?service=kitchen$/)
  await expect(page.getByLabel('خدمت موردنظر')).toHaveValue('kitchen')
  await page.getByRole('button', { name: 'ذخیرهٔ پیش‌نویس' }).click()
  await expect(page.getByRole('main').getByRole('alert')).toContainText('نیاز اصلی')
  await page.getByLabel('نیاز اصلی').selectOption('نوسازی ظاهر')
  await page.getByLabel('طول تقریبی، متر').fill('۳٫۵')
  await page.getByLabel('بودجهٔ تقریبی، تومان').fill('۱۲۳۴۵۶')
  await page.getByRole('button', { name: 'ذخیرهٔ پیش‌نویس' }).click()
  await expect(page.getByRole('status')).toContainText('در این مرورگر ذخیره شد')
  await page.reload()
  await expect(page.getByLabel('طول تقریبی، متر')).toHaveValue('3.5')
  await expect(page.locator('input[type=email], input[type=tel]')).toHaveCount(0)
  await page.goto('/for-professionals')
  await page.getByRole('link', { name: 'آماده‌سازی پروندهٔ همکاری' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('پروندهٔ همکاری حرفه‌ای')
})

test('Persian search, fallback results and guide to project', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('جست‌وجو در راهنماها و سؤال‌های متداول').fill('آشپزخانه كوچك')
  await page.getByRole('button', { name: 'جست‌وجو', exact: true }).click()
  await page.locator('#search').getByRole('link', { name: 'برای آشپزخانه کوچک چه رنگی مناسب است؟' }).click()
  await page.getByRole('link', { name: 'ابزار و راهنمای مرتبط' }).click()
  await page.getByRole('radio', { name: 'ممبران' }).check()
  await page.getByRole('radio', { name: 'زیتونی' }).check()
  await page.getByRole('button', { name: 'ذخیرهٔ انتخاب‌ها' }).click()
  await page.getByRole('link', { name: 'رفتن به پروندهٔ پروژه' }).click()
  await expect(page.getByText('انتخاب ذخیره‌شدهٔ شما، ممبران با رنگ زیتونی.')).toBeVisible()
  await page.goto('/guides')
  await page.getByLabel('جست‌وجو در راهنماها و سؤال‌های متداول').fill('xyzzy')
  await page.getByRole('button', { name: 'جست‌وجو', exact: true }).click()
  await expect(page.getByText('نتیجه‌ای پیدا نشد.', { exact: false })).toBeVisible()
})

test('comparison filters and preview indexing headers', async ({ page }) => {
  const response = await page.goto('/tools/cabinet-comparison')
  expect(response?.headers()['x-robots-tag']).toContain('noindex')
  await expect(page.getByRole('row')).toHaveCount(7)
  await page.getByRole('checkbox', { name: 'هایگلاس' }).uncheck()
  await expect(page.getByRole('row')).toHaveCount(6)
  await page.goto('/')
  const slider = page.getByRole('slider')
  await slider.focus()
  await page.keyboard.press('ArrowRight')
  await expect(slider).toHaveValue('51')
})

test('all internal links on key pages resolve', async ({ page, request }) => {
  const links = new Set<string>()
  for (const route of ['/', '/guides', '/for-professionals', '/services/kitchen', '/tools/kitchen-cost-calculator']) {
    await page.goto(route)
    for (const href of await page.locator('a[href^="/"]').evaluateAll(elements => elements.map(element => element.getAttribute('href')!))) {
      links.add(href.split('#')[0])
    }
  }
  const results = await Promise.all([...links].map(async href => [href, (await request.get(href)).status()] as const))
  expect(results.filter(([, status]) => status !== 200)).toEqual([])
})

for (const width of [1440, 1024, 768, 390, 360]) {
  test('responsive layout at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    for (const route of ['/', '/tools/material-selector', '/tools/cabinet-comparison', '/project-brief']) {
      const response = await page.goto(route)
      expect(response?.ok()).toBeTruthy()
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      if ([390, 1440].includes(width) && process.env.SCREENSHOTS) {
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all([...document.images].map(image => { image.loading = 'eager'; return image.decode() }))
        })
        await page.screenshot({ path: process.env.SCREENSHOTS + '/' + width + '-' + (route.slice(1).replaceAll('/', '-') || 'home') + '.png', fullPage: true })
      }
    }
    expect(errors).toEqual([])
  })
}
