const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = process.env.TEST_ORIGIN || 'http://127.0.0.1:4173';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 850 } });
    const errors = [];
    page.setDefaultTimeout(10_000);
    page.on('pageerror', e => errors.push(e.message));
    // Keep CI independent of image hosts, fonts and external integrations.
    await page.route('**/*', route => {
      const origin = new URL(route.request().url()).origin;
      return origin === base ? route.continue() : route.abort();
    });
    await page.goto(base + '/products');
    const add = page.getByRole('button', { name: 'Add', exact: true }).first();
    await add.click();
    await add.click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('farmfresh_cart') || '[]')[0]?.quantity === 2);
    await page.locator('a[href="/cart"]:visible').first().click();
    await page.getByRole('button', { name: 'Proceed to Checkout' }).waitFor();
    await page.reload();
    await page.getByRole('button', { name: 'Proceed to Checkout' }).waitFor();
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('farmfresh_cart')));
    assert.equal(saved.length, 1);
    assert.equal(saved[0].quantity, 2);
    assert.ok((await page.locator('body').innerText()).includes(saved[0].productName));
    assert.deepEqual(errors, []);
    console.log('Browser check passed');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
