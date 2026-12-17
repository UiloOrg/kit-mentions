import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('mentions 覆盖 · 外部值同步、边界判断与搜索事件', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=coverage');
  const input = page.locator('#mentions-ro textarea');
  await page.locator('#mentions-external').click();
  await expect(input).toHaveValue('外部内容');
  await input.fill('a@');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);
  await input.fill('a\n@');
  await expect(page.locator('.u-mentions__panel')).toBeVisible();
  await expect(page.locator('.u-mentions__option')).toHaveCount(2);
  await input.fill('@林 ');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);
  await input.fill('@林\n');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);
  await input.fill('@林');
  await expect(page.locator('.u-mentions__panel')).toBeVisible();
  await expect(page.locator('.u-mentions__option')).toHaveCount(1);
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      }),
  );
  await expect(page.locator('.u-popover')).toHaveAttribute('style', /width: 320px/);
  await captureStep(page, testInfo, '07-mentions-panel', {
    selector: '#mentions-ro',
    kind: 'focus',
  });

  await page.keyboard.press('Escape');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-mentions__panel')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);
  await expect(input).toHaveValue('林晓 ');

  await input.fill('@');
  await expect(page.locator('.u-mentions__panel')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.u-mentions__panel')).toHaveCount(0);

  await page.goto('/?demo=events');
  const eventInput = page.locator('#mentions-events textarea');
  await eventInput.fill('@林');
  await expect(page.locator('.demo-log')).toContainText('search: 林');
  await eventInput.fill('@');
  await expect(page.locator('.u-mentions__panel')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-mentions__panel')).toBeVisible();

  expect(errors).toEqual([]);
});

test('mentions 覆盖 · 整块删除与边界条件', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=whole');
  const input = page.locator('#mentions-whole textarea');
  await input.fill('分类 缺陷,');
  await input.focus();
  await page.evaluate(() => {
    const textarea = document.querySelector<HTMLTextAreaElement>('#mentions-whole textarea');
    textarea?.setSelectionRange(textarea.value.length, textarea.value.length);
  });
  await page.keyboard.press('Backspace');
  await expect(input).toHaveValue('分类 ');
  await input.fill('普通 ');
  await input.focus();
  await page.evaluate(() => {
    const textarea = document.querySelector<HTMLTextAreaElement>('#mentions-whole textarea');
    textarea?.setSelectionRange(textarea.value.length, textarea.value.length);
  });
  await page.keyboard.press('Backspace');
  await expect(input).toHaveValue('普通');
  await input.fill('分类 缺陷,');
  await input.focus();
  await page.evaluate(() => {
    const textarea = document.querySelector<HTMLTextAreaElement>('#mentions-whole textarea');
    textarea?.setSelectionRange(0, textarea.value.length);
  });
  await page.keyboard.press('Backspace');
  await expect(input).toHaveValue('');
  await captureStep(page, testInfo, '08-whole-delete', {
    selector: '#mentions-whole',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('mentions 覆盖 · 实例暴露、只读面板事件与卸载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=coverage');
  await page.locator('#mentions-read').click();
  await expect(page.locator('#mentions-exposed')).toContainText('u-mentions');
  await expect(page.locator('#mentions-exposed')).toContainText('TEXTAREA');
  await expect(page.locator('#mentions-exposed')).toContainText('|popover');
  await page.locator('#mentions-focus').click();
  const input = page.locator('#mentions-ro textarea');
  await expect(input).toBeFocused();
  await page.locator('#mentions-blur').click();
  await expect(input).not.toBeFocused();
  await page.locator('#mentions-close').click();

  await input.fill('@');
  const panel = page.locator('.u-mentions__panel');
  await expect(panel).toBeVisible();
  await page.keyboard.press('F2');
  await expect(panel).toHaveCount(0);
  await input.click();
  await expect(panel).toHaveCount(0);
  await page.keyboard.press('F2');
  await expect(panel).toBeVisible();
  await captureStep(page, testInfo, '09-readonly-popover', {
    selector: '#mentions-ro',
    kind: 'focus',
  });
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await page.locator('#toggle-mentions').click();
  await expect(page.locator('#mentions-mount-area .u-mentions')).toHaveCount(0);

  expect(errors).toEqual([]);
});
