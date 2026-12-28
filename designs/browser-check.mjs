// Run against designs/serve.mjs. No form submissions or external navigation.
import assert from 'node:assert/strict';
import {chromium, firefox, webkit, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const brands = ['whumpo', 'chapelcloud', 'labthrift', 'openhost'];
const sizes = [320, 375, 390, 768, 900, 901, 1024, 1440, 1920];
const engines = process.argv.includes('--all-browsers') ? [chromium, firefox, webkit] : [chromium];

async function checkLayout(page) {
  const width = page.viewportSize().width;
  const overflow = await page.evaluate(() => {
    const bad = [];
    if (document.documentElement.scrollWidth > innerWidth) bad.push('document');
    for (const item of document.querySelectorAll('main a, main button, h1, h2, h3, nav a, summary, .hosting-quote')) {
      const rect = item.getBoundingClientRect();
      if (rect.width && (rect.left < -1 || rect.right > innerWidth + 1 || item.scrollWidth > item.clientWidth + 1)) {
        bad.push(item.textContent.trim().slice(0, 60));
      }
    }
    return bad;
  });
  assert.deepEqual(overflow, [], `${page.url()} overflows at ${width}px: ${overflow.join(', ')}`);
}

async function audit(page) {
  const results = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  const errors = results.violations.map(v => [v.id, v.nodes.map(n => n.target)]);
  assert.deepEqual(errors, [], `${page.url()} accessibility: ${JSON.stringify(errors)}`);
}

// WebKit upgrades even HTTP loopback subresources when the production CSP is present.
// Serve the same local responses under an HTTPS test origin, keeping the CSP intact.
async function localPreview(context, origin) {
  if (!origin.startsWith('https:')) return;
  await context.route(origin + '/**', async route => {
    const localURL = route.request().url().replace('https:', 'http:');
    const response = await context.request.get(localURL);
    await route.fulfill({response});
    await response.dispose();
  });
}

async function testPage(browser, origin, engine) {
  const context = await browser.newContext({reducedMotion: 'reduce'});
  await localPreview(context, origin);
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('requestfailed', r => errors.push(r.url() + ' ' + r.failure()?.errorText));
  page.on('response', r => { if (!r.ok() && r.status() !== 304) errors.push(r.url()); });
  page.on('request', r => { if (new URL(r.url()).origin !== origin) errors.push(r.url()); });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {value: {
      writeText: async address => {
        if (window.copyDenied) throw new Error('No permission');
        window.copied = address;
      }
    }});
  });
  for (const width of sizes) {
    await page.setViewportSize({width, height: width < 1000 ? 844 : 900});
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const menu = page.locator('.menu-toggle');
    assert.equal(await menu.isVisible(), width <= 900);
    if (width <= 900) {
      await menu.press('Enter');
      await page.keyboard.press(engine === webkit ? 'Alt+Tab' : 'Tab');
      assert.equal(await page.locator(':focus').getAttribute('href'), '#capabilities');
      await page.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      assert(await menu.evaluate(el => document.activeElement === el));
      await menu.click();
    }
    await page.locator('#main-nav a[href="#products"]').click();
    assert.equal(new URL(page.url()).hash, '#products');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    for (const brand of brands) {
      const tab = page.locator('#tab-' + brand);
      await tab.click();
      assert.equal(await tab.getAttribute('aria-selected'), 'true');
      assert.equal(new URL(page.url()).hash, '#product-' + brand);
      const panel = page.locator('#product-' + brand);
      assert(await panel.isVisible());
      assert.equal(await page.locator('[role=tabpanel]:visible').count(), 1);
      assert(await panel.locator(`a[href="/legal/${brand}"]`).isVisible());
      await checkLayout(page);
      if (engine === chromium && [390,1440].includes(width)) await audit(page);
    }
    const vertical = await page.locator('[role=tablist]').getAttribute('aria-orientation') === 'vertical';
    await page.locator('#tab-openhost').press('Home');
    await page.keyboard.press(vertical ? 'ArrowDown' : 'ArrowRight');
    assert(await page.locator('#tab-chapelcloud:focus').count());
    await page.keyboard.press('End');
    assert(await page.locator('#tab-openhost:focus').count());
    await page.reload();
    assert(await page.locator('#product-openhost').isVisible());
    if (width !== 390 && width !== 1440) continue;
    const copy = page.locator('[data-copy-email]');
    await copy.click();
    await page.getByText('Email address copied', {exact:true}).first().waitFor();
    assert.equal(await page.evaluate(() => window.copied), 'hello@digifender.com');
    await page.evaluate(() => window.copyDenied = true);
    await copy.click();
    await page.locator('button[data-copy-email]').filter({hasText:'Copy failed'}).waitFor();
    assert(await page.locator('.contact-email a[href="mailto:hello@digifender.com"]').isVisible());
    await page.emulateMedia({reducedMotion:'no-preference'});
    const motion = page.locator('.motion-toggle');
    await motion.click();
    assert.equal(await motion.getAttribute('aria-pressed'), 'true');
    await motion.click();
    assert.equal(await motion.getAttribute('aria-pressed'), 'false');
    await page.emulateMedia({reducedMotion:'reduce'});
    await expect(motion).toBeDisabled();
  }
  await page.goto(origin + '/managed-hosting');
  const categories = page.locator('.hosting-catalog details');
  assert.equal(await categories.count(), 10);
  for (const category of await categories.all()) await category.locator('summary').press('Enter');
  assert.equal(await page.locator('.hosting-quote:visible').count(), 77);
  for (const width of sizes) {
    await page.setViewportSize({width, height: 844});
    await checkLayout(page);
    if (engine === chromium && [390,1440].includes(width)) await audit(page);
  }
  assert.deepEqual(errors, []);
  await context.close();

  const fallback = await browser.newPage({javaScriptEnabled: false, viewport: {width: 320, height: 720}});
  await localPreview(fallback.context(), origin);
  await fallback.goto(origin);
  assert.equal(await fallback.locator('.product-panel:visible').count(), 4);
  assert(await fallback.locator('#main-nav').isVisible());
  assert(await fallback.locator('[data-copy-email]').isHidden());
  await fallback.locator('#main-nav a[href="/managed-hosting"]').click();
  await fallback.locator('summary').first().click();
  assert(await fallback.locator('.hosting-quote').first().isVisible());
  await fallback.close();
}

for (const engine of engines) {
  const browser = await engine.launch();
  try {
    for (const port of [8793, 8794]) {
      const origin = (engine === webkit ? 'https' : 'http') + '://127.0.0.1:' + port;
      await testPage(browser, origin, engine);
      console.log(`${engine.name()} ${browser.version()} · ${origin} · ${sizes.length} widths passed`);
    }
  } finally {
    await browser.close();
  }
}
