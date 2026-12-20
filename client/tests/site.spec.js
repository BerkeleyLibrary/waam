const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.route('https://www.googletagmanager.com/**', (route) => route.abort());
});

test('switching to Arabic persists across reloads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/home$/);
    await page.locator('.language').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.reload();
    await expect(page.locator('h1')).toContainText('مرحبا');
});

test('a record search links to the matching fixture manuscript', async ({ page }) => {
    await page.goto('/home');
    await page.locator('#search-nav-dropdown').click();
    await page.locator('nav a[href="/titles"]').click();
    await page.selectOption('#search-field-name', 'waamdId');
    await page.fill('#search-query-input', '5648');
    await page.click('button[type=submit]');
    await page.getByRole('link', { name: 'تخميس العشرينيات' }).click();
    await expect(page).toHaveURL(/\/titles\/5648\?/);
    await expect(page.locator('.main-content')).toContainText('Falke/2740/MS');
});

test('the Arabic keyboard edits the selected advanced search field', async ({ page }) => {
    await page.goto('/titles?advanced=true');
    await page.locator('.fa-keyboard').nth(1).click();
    await page.getByText('ت', { exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.locator('#search-query-input_1')).toHaveValue('ت');
    await expect(page.locator('#search-query-input')).toHaveValue('');
});

test('logout returns to the public home page', async ({ page }) => {
    await page.goto('/logout');
    await expect(page).toHaveURL(/\/home$/);
    await expect(page.locator('nav a[href="/login"]')).toBeVisible();
});
