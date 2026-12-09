import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const prepare = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    const apply = (): void => {
      document.documentElement?.setAttribute('data-uilo-touch', '');
    };
    apply();
    document.addEventListener('DOMContentLoaded', apply);
  });
  await page.goto('/?demo=basic');
  await expect(page.locator('#mentions-basic textarea')).toBeVisible();
};

test('mentions 移动端：输入框下方内联列表、触控尺寸与回填', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await prepare(page);
  const root = page.locator('#mentions-basic');
  const input = root.locator('textarea');
  await input.focus();
  await page.keyboard.type('@');

  const inline = root.locator('.u-mentions__inline');
  await expect(inline).toBeVisible();
  await expect(page.locator('.u-drawer')).toHaveCount(0);
  await expect(inline.locator('.u-mentions__option')).toHaveCount(3);

  const metrics = await page.evaluate(() => {
    const inputEl = document.querySelector<HTMLTextAreaElement>('#mentions-basic textarea');
    const inlineEl = document.querySelector<HTMLElement>('#mentions-basic .u-mentions__inline');
    const option = document.querySelector<HTMLElement>('#mentions-basic .u-mentions__option');
    const inputRect = inputEl?.getBoundingClientRect();
    const inlineRect = inlineEl?.getBoundingClientRect();
    return {
      inlineTop: inlineRect?.top ?? 0,
      inputBottom: inputRect?.bottom ?? 0,
      optionHeight: option?.getBoundingClientRect().height ?? 0,
      inputFontSize: inputEl ? Number.parseFloat(getComputedStyle(inputEl).fontSize) : 0,
      scrollWidth: document.scrollingElement?.scrollWidth ?? 0,
      viewportWidth: window.innerWidth,
    };
  });
  expect(metrics.inlineTop).toBeGreaterThanOrEqual(metrics.inputBottom - 1);
  expect(metrics.optionHeight).toBeGreaterThanOrEqual(44);
  expect(metrics.inputFontSize).toBeGreaterThanOrEqual(16);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.viewportWidth + 1);
  await captureStep(page, testInfo, '01-inline', { selector: '#mentions-basic', kind: 'after' });

  await inline.locator('.u-mentions__option').first().click();
  await expect(inline).toHaveCount(0);
  await expect(input).toHaveValue('林晓 ');
  await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe('TEXTAREA');
  await captureStep(page, testInfo, '02-selected', { selector: '#mentions-basic', kind: 'after' });

  expect(errors).toEqual([]);
});

test('mentions 移动端：窄屏输入过滤且无横向溢出', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.setViewportSize({ width: 320, height: 844 });
  await prepare(page);
  const root = page.locator('#mentions-basic');
  const input = root.locator('textarea');
  await input.focus();
  await page.keyboard.type('@林');

  const inline = root.locator('.u-mentions__inline');
  await expect(inline).toBeVisible();
  await expect(inline.locator('.u-mentions__option')).toHaveCount(1);
  await expect(inline.locator('.u-mentions__option').first()).toContainText('林晓');

  const overflow = await page.evaluate(() => ({
    page: (document.scrollingElement?.scrollWidth ?? 0) - window.innerWidth,
    component: (() => {
      const element = document.querySelector<HTMLElement>('#mentions-basic');
      return element ? element.scrollWidth - element.clientWidth : 0;
    })(),
  }));
  expect(overflow.page).toBeLessThanOrEqual(1);
  expect(overflow.component).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '03-narrow', { selector: '#mentions-basic', kind: 'after' });

  expect(errors).toEqual([]);
});
