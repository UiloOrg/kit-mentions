import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('mentions：触发、键盘、筛选与可访问性', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#mentions-basic textarea')).toBeVisible();
  await captureStep(page, testInfo, '01-entry');

  const input = page.locator('#mentions-basic textarea');
  await input.click();
  await input.fill('你好 @');
  const options = page.locator('.u-mentions__option');
  await expect(options).toHaveCount(3);
  await expect(input).toHaveAttribute('role', 'combobox');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  const listId = await input.getAttribute('aria-controls');
  expect(listId).toBeTruthy();
  await expect(page.locator(`#${listId}`)).toHaveAttribute('role', 'listbox');

  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-mentions__option.is-active')).toContainText('陈默');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('你好 陈默 ');
  await expect(page.locator('#mentions-selected')).toHaveText('陈默');
  await expect(input).toBeFocused();
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await captureStep(page, testInfo, '02-keyboard');

  await input.fill('@陈');
  await expect(options).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');

  await input.fill('@');
  await expect(options).toHaveCount(3);
  await options.filter({ hasText: '王宁' }).click();
  await expect(input).toHaveValue('王宁 ');
  await captureStep(page, testInfo, '03-filter');

  expect(errors).toEqual([]);
});

test('mentions：触发字符、分隔符与多触发符', async ({ page }, testInfo) => {
  await page.goto('/?demo=trigger');
  const options = page.locator('.u-mentions__option');

  const tags = page.locator('#mentions-tags textarea');
  await expect(tags).toHaveAttribute('aria-labelledby', 'tag-label');
  await tags.fill('分类 #');
  await tags.pressSequentially('缺');
  await expect(page.locator('#tag-hint')).toContainText('搜索：缺');
  await expect(options).toHaveCount(4);
  await options.filter({ hasText: '缺陷' }).click();
  await expect(tags).toHaveValue('分类 缺陷,');
  await expect(page.locator('#tag-hint')).toContainText('选择：缺陷');
  await captureStep(page, testInfo, '04-trigger');

  const multi = page.locator('#mentions-multi textarea');
  await multi.fill('#');
  await expect(options).toHaveCount(4);
  await multi.fill('@');
  await expect(options).toHaveCount(4);
});

test('mentions：禁用、只读、错误、加载与空态', async ({ page }, testInfo) => {
  await page.goto('/?demo=states');

  await expect(page.locator('#mentions-disabled textarea')).toBeDisabled();
  await expect(page.locator('#mentions-readonly textarea')).toHaveAttribute('readonly', '');
  await expect(page.locator('#mentions-disabled')).toHaveClass(/is-disabled/);
  await expect(page.locator('#mentions-readonly')).toHaveClass(/is-readonly/);

  const invalid = page.locator('#mentions-invalid textarea');
  await expect(invalid).toHaveAttribute('aria-invalid', 'true');
  await expect(invalid).toHaveAttribute('aria-required', 'true');
  await expect(invalid).toHaveAttribute('aria-describedby', 'mentions-invalid-help');
  await expect(page.locator('#mentions-invalid')).toHaveClass(/is-invalid/);

  const loading = page.locator('#mentions-loading textarea');
  await loading.fill('@');
  await expect(page.locator('.u-mentions__status')).toBeVisible();
  await expect(loading).toHaveAttribute('aria-busy', 'true');
  await expect(page.locator('.u-mentions__option')).toHaveCount(3);
  await captureStep(page, testInfo, '05-loading');

  const empty = page.locator('#mentions-empty textarea');
  await empty.fill('@');
  await expect(page.locator('.u-mentions__empty')).toContainText('暂无候选');
  await expect(empty).toHaveAttribute('aria-expanded', 'true');
});

test('mentions：整块删除提及', async ({ page }, testInfo) => {
  await page.goto('/?demo=whole');
  const multi = page.locator('#mentions-whole textarea');
  await multi.fill('分类 缺陷,');
  await multi.focus();
  await page.evaluate(() => {
    const textarea = document.querySelector<HTMLTextAreaElement>('#mentions-whole textarea');
    textarea?.setSelectionRange(textarea.value.length, textarea.value.length);
  });
  await page.keyboard.press('Backspace');
  await expect(multi).toHaveValue('分类 ');
  await captureStep(page, testInfo, '06-whole-delete');
});
