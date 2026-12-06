import { expect, test, type Page } from '@playwright/test';

const LIVE = !!process.env.BASE_URL;
const KAZAKH_LETTERS = 'ӘәҒғҚқҢңӨөҰұҮүҺһІі';

/** The free host first serves an anti-bot page that sets a cookie and reloads. */
async function open(page: Page, path = '/') {
  await page.goto(path);
  await page.waitForSelector('h1');
}

test('E01: language switch updates lang, title and URL and survives a reload', async ({ page }) => {
  await open(page, '/?lang=kk');
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk');

  await page.getByRole('button', { name: 'ENG' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/Bekzhan Mauken/);
  expect(new URL(page.url()).searchParams.get('lang')).toBe('en');

  await page.goto('/'); // no ?lang= → the saved choice must win
  await expect(page.locator('h1')).toHaveText('Bekzhan Mauken');
});

test('E02: a ?lang=ru link opens the Russian version', async ({ page }) => {
  await open(page, '/?lang=ru');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.getByRole('heading', { name: 'Обо мне' })).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Flutter-разработчик/);
});

for (const width of [360, 768, 1024, 1440]) {
  test(`E03: no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const lang of ['kk', 'ru', 'en']) {
      await open(page, `/?lang=${lang}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, lang).toBeLessThanOrEqual(0);
    }
  });
}

test('E04: Kazakh letters are drawn with the site font, not a fallback', async ({ page }) => {
  await open(page, '/?lang=kk');
  const result = await page.evaluate(async (letters) => {
    await document.fonts.load(`700 32px "Manrope Variable"`, letters);
    await document.fonts.ready;
    const extLoaded = [...document.fonts].some(
      (f) => f.family.includes('Manrope') && f.unicodeRange.includes('U+460-52F') && f.status === 'loaded',
    );
    return { check: document.fonts.check(`700 32px "Manrope Variable"`, letters), extLoaded };
  }, KAZAKH_LETTERS);
  expect(result).toEqual({ check: true, extLoaded: true });
  await expect(page.locator('body')).toContainText('Қазақстан');
});

test('E05: menu works on a phone and closes after choosing a section', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout only');
  await open(page, '/?lang=ru');
  const burger = page.getByRole('button', { name: 'Меню' });
  const nav = page.locator('#site-nav');

  await expect(nav).toBeHidden();
  await burger.click();
  await expect(nav).toBeVisible();
  await expect(burger).toHaveAttribute('aria-expanded', 'true');

  await nav.getByRole('link', { name: 'Проекты' }).click();
  await expect(nav).toBeHidden();
  await expect(page.locator('#projects')).toBeInViewport();
});

test('E06: every navigation link leads to its section', async ({ page, isMobile }) => {
  await open(page, '/?lang=en');
  const ids = await page.locator('#site-nav a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!.slice(1)));
  expect(ids.length).toBeGreaterThanOrEqual(7);
  for (const id of ids) {
    if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator(`#site-nav a[href="#${id}"]`).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test('E07: page loads without console errors or CSP violations', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  await open(page, '/?lang=kk');
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await page.waitForLoadState('networkidle');
  expect(problems).toEqual([]);
});

test('E08: the photo loads and has alt text and fixed size', async ({ page }) => {
  await open(page, '/?lang=en');
  const img = page.locator('.hero__photo img');
  await expect(img).toHaveAttribute('alt', /Bekzhan Mauken/);
  await expect(img).toHaveAttribute('width', '960');
  await expect(img).toHaveAttribute('height', '1200');
  expect(await img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
});

// ----- Checks that only make sense on the deployed site (vite preview serves index.html for any path) -----

test('E09: unknown address returns the custom trilingual 404 page', async ({ page }) => {
  test.skip(!LIVE, 'needs the real host: run with BASE_URL');
  await open(page, '/'); // pass the anti-bot check first, otherwise the status is 200
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Бет табылмады');
  await expect(page.locator('body')).toContainText('Page not found');
});

test('E10: http redirects to https and the page is served as UTF-8', async ({ page }) => {
  test.skip(!LIVE, 'needs the real host: run with BASE_URL');
  const httpUrl = process.env.BASE_URL!.replace(/^https:/, 'http:');
  await page.goto(httpUrl);
  await page.waitForSelector('h1');
  expect(page.url()).toMatch(/^https:\/\//);
  const res = await page.goto('/');
  expect(res?.headers()['content-type']).toMatch(/charset=utf-8/i);
});
