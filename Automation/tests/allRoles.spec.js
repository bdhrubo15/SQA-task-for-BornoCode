// Starter script, not yet run against ShopCloud. Verify selectors and results by hand.
require('dotenv').config();
const { test, expect } = require('@playwright/test');
test.use({ channel: 'msedge', video: 'off' });
const BASE = 'https://makewebsite.tech';
const { LOGIN_URL } = process.env;
const passwordFor = (email) =>
    process.env[Object.keys(process.env).find((k) => k.endsWith('_EMAIL') && process.env[k] === email).replace('_EMAIL', '_PASSWORD')];
const roles = {
    platform: process.env.PLATFORM_EMAIL,
    owner: process.env.OWNER_EMAIL,
    manager: process.env.MANAGER_EMAIL,
    cashier: process.env.CASHIER_EMAIL,
    warehouse: process.env.WAREHOUSE_EMAIL,
};
const logout = (page) => page.getByText('Logout', { exact: true });

async function login(page, email, password = passwordFor(email)) {
    await page.goto(LOGIN_URL);
    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').fill(password);
    await page.getByRole('button', { name: /log ?in|sign ?in/i }).click();
}

// Opens each sidebar group and collects every internal link
async function sidebarLinks(page) {
    const found = new Set();
    const collect = async () => {
        for (const h of await page.locator('aside a[href], nav a[href]').evaluateAll((a) => a.map((x) => x.href)))
            if (h.startsWith(BASE) && !/logout/i.test(h)) found.add(h);
    };
    await collect();
    const toggles = page.locator('aside button, nav button').filter({ hasNotText: /logout|install/i });
    for (let i = 0; i < (await toggles.count()); i++) {
        if (await toggles.nth(i).isVisible()) await toggles.nth(i).click();
        await collect();
    }
    return [...found];
}

for (const [role, email] of Object.entries(roles)) {
    test.describe(role, () => {
        test('TC-001 valid login', async ({ page }) => {
            await login(page, email);
            await expect(logout(page)).toBeVisible();
        });

        test('TC-002 wrong password', async ({ page }) => {
            await login(page, email, 'Wrong@123');
            await expect(page.locator('input[type="password"]')).toBeVisible();
            await expect(logout(page)).toHaveCount(0);
        });

        test('TC-003 Back after logout', async ({ page }) => {
            await login(page, email);
            await logout(page).click();
            await expect(page.locator('input[type="password"]')).toBeVisible();
            await page.goBack();
            await page.reload();
            await expect(logout(page)).toHaveCount(0);
        });

        test('TC-004 all menu pages load', async ({ page }) => {
            test.setTimeout(300_000);
            await login(page, email);
            await expect(logout(page)).toBeVisible();
            const links = await sidebarLinks(page);
            expect(links.length, 'no sidebar links found, fix selector').toBeGreaterThan(0);
            for (const url of links) {
                const res = await page.goto(url);
                expect.soft(res?.status() ?? 200, url).toBeLessThan(400);
                await expect.soft(page.locator('body'), url).not.toContainText(/page not found|something went wrong/i);
            }
            await test.info().attach(`${role}-menus.txt`, { body: links.join('\n'), contentType: 'text/plain' });
        });

        test('TC-005 panel access by URL', async ({ page }) => {
            await login(page, email);
            await expect(logout(page)).toBeVisible();
            for (const path of ['/platform', '/client']) {
                await page.goto(BASE + path);
                await page.waitForLoadState('networkidle');
                // Review these screenshots and decide Pass or Fail yourself
                await test.info().attach(`${role} ${path} -> ${page.url()}`,
                    { body: await page.screenshot(), contentType: 'image/png' });
            }
        });

        test('TC-006 mobile layout', async ({ page }) => {
            await page.setViewportSize({ width: 360, height: 740 });
            await login(page, email);
            await page.waitForLoadState('networkidle');
            const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
            expect(extra, 'sideways scroll').toBeLessThanOrEqual(1);
        });
    });
}

test('TC-007 panel URLs without login', async ({ page }) => {
    for (const path of ['/platform', '/client']) {
        await page.goto(BASE + path);
        await expect.soft(page.locator('input[type="password"]'), path).toBeVisible();
    }
});