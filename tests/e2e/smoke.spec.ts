// Humo del sitio compilado (dist/ servido con astro preview) en 1920×1080, 1440×900 y 390×844.
// El formulario nunca se envía: toda petición a /api/estimate se intercepta y el test falla si llega a salir una.
// Las peticiones a otros dominios (Turnstile, Google Maps, sello BBB…) se cortan para que el test no dependa de la red;
// sus errores de consola se ignoran, los del propio sitio no.
import { test, expect, type Page, type ConsoleMessage } from '@playwright/test';

const SAMPLE: [string, string][] = [
  ['home', '/'],
  ['servicio', '/sealcoating/'],
  ['ciudad', '/kuna-idaho/'],
  ['boise × servicio', '/boise-idaho/sealcoating/'],
  ['post', '/why-asphalt-cracks-fast-idaho/'],
  ['caso', '/case-studies/maverik-gas-station-asphalt-patching-boise/'],
  ['reseñas', '/reviews/'],
  ['contacto', '/contact-us/'],
];

const isLocal = (u: string | URL) => {
  const { hostname } = new URL(String(u));
  return hostname === '127.0.0.1' || hostname === 'localhost';
};

/** Corta terceros, intercepta /api/estimate y recoge errores de consola y de página del propio sitio. */
async function guard(page: Page) {
  const errors: string[] = [];
  const estimateRequests: string[] = [];
  await page.route((url) => !isLocal(url), (route) => route.abort());
  await page.route('**/api/estimate**', (route) => {
    estimateRequests.push(`${route.request().method()} ${route.request().url()}`);
    return route.abort();
  });
  page.on('console', (msg: ConsoleMessage) => {
    if (msg.type() !== 'error') return;
    const where = msg.location()?.url ?? '';
    if (where && !isLocal(where)) return; // recurso de terceros cortado
    if (/turnstile|challenges\.cloudflare\.com/i.test(msg.text())) return; // Turnstile no funciona en localhost
    if (/Failed to load resource: net::ERR_FAILED/.test(msg.text()) && where && !isLocal(where)) return;
    errors.push(`${msg.text()}${where ? ` (${where})` : ''}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  return { errors, estimateRequests };
}

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 1080;

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.8)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
}

for (const [name, path] of SAMPLE) {
  test(`humo: ${name} (${path})`, async ({ page }) => {
    const g = await guard(page);
    const res = await page.goto(path, { waitUntil: 'load' });
    expect(res?.status(), 'responde 200').toBe(200);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();

    await scrollThrough(page);
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const wide = [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > w + 1 && getComputedStyle(el).position !== 'fixed';
        })
        .slice(0, 3)
        .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')}`);
      return { w, sw, wide };
    });
    expect(overflow.sw, `sin desborde horizontal (ancho ${overflow.w}; elementos que asoman: ${overflow.wide.join(', ')})`).toBeLessThanOrEqual(overflow.w + 1);

    expect(g.errors, 'sin errores de consola del sitio').toEqual([]);
    expect(g.estimateRequests, 'no sale ninguna petición a /api/estimate').toEqual([]);
  });
}

// Sin desborde horizontal en móvil estrecho (DESIGN.md §14): a 320, 360 y 390 la página mide lo mismo que la ventana.
// Corre una sola vez (proyecto móvil) y fija el ancho en cada vuelta.
const NARROW: [string, string][] = [
  ['home', '/'],
  ['ciudad', '/kuna-idaho/'],
  ['servicio', '/parking-lot-sealcoating/'],
  ['precio', '/sealcoating-cost/'],
  ['post', '/rain-after-driveway-sealcoating-idaho/'],
];
for (const [name, path] of NARROW) {
  test(`sin desborde horizontal a 320–390: ${name} (${path})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile-390', 'se mide una vez, en el proyecto móvil');
    await guard(page);
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path, { waitUntil: 'load' });
      await scrollThrough(page);
      await page.waitForTimeout(200);
      const r = await page.evaluate(() => {
        const cw = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll<HTMLElement>('main *')]
          .filter((el) => el.getBoundingClientRect().right > cw + 1 && getComputedStyle(el).position !== 'fixed')
          .slice(0, 3)
          .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')}`);
        return { sw: document.documentElement.scrollWidth, iw: innerWidth, wide };
      });
      expect(r.sw, `a ${width}: scrollWidth ${r.sw} ≠ innerWidth ${r.iw} (asoman: ${r.wide.join(', ')})`).toBe(r.iw);
      expect(r.iw, `a ${width}: la ventana se ensanchó a ${r.iw}`).toBe(width);
    }
  });
}

test('menú: el megamenú (escritorio) o el menú móvil abre y cierra', async ({ page }) => {
  const g = await guard(page);
  await page.goto('/kuna-idaho/', { waitUntil: 'load' });
  if (isMobile(page)) {
    const toggle = page.locator('[data-menu-toggle]');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const sheet = page.locator('#msheet');
    await expect(sheet).toBeVisible();
    await sheet.locator('[data-go="dd-services"]').click();
    await expect(sheet.locator('[data-level="dd-services"]')).toHaveClass(/\bon\b/);
    await expect(sheet.locator('[data-level="dd-services"] a.ddproduct').first()).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(sheet).toBeHidden();
  } else {
    const tab = page.locator('.ddt[data-panel="dd-services"]');
    const panel = page.locator('#ddpanel');
    await tab.click();
    await expect(tab).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toHaveClass(/\bon\b/);
    await expect(panel.locator('#dd-services a.ddproduct').first()).toBeVisible();
    await expect(panel.locator('#dd-services a.ddproduct[href="/asphalt-paving/"]')).toBeVisible();
    await tab.click();
    await expect(tab).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).not.toHaveClass(/\bon\b/);
  }
  expect(g.errors).toEqual([]);
});

test('menú, barra superior y pie: cada enlace interno responde 200 sin redirigir', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop-1440', 'los enlaces son los mismos en todos los tamaños: se piden una vez');
  await guard(page);
  await page.goto('/', { waitUntil: 'load' });
  const hrefs = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>('header a[href], #ddpanel a[href], #msheet a[href], footer a[href], [data-mobile-bar] a[href]')].map((a) => a.getAttribute('href')!),
  );
  const internal = [...new Set(hrefs.filter((h) => h.startsWith('/') && !h.startsWith('//')).map((h) => h.split('#')[0]))];
  expect(internal.length).toBeGreaterThan(30);
  for (const p of ['/asphalt-paving/', '/driveway-sealcoating/', '/sealcoating-cost/', '/areas-we-serve/']) expect(internal, `${p} está enlazada en el menú o el pie`).toContain(p);
  const bad: string[] = [];
  for (const h of internal) {
    const r = await page.request.get(h, { maxRedirects: 0 });
    if (r.status() !== 200) bad.push(`${h} → ${r.status()}`);
  }
  expect(bad).toEqual([]);
});

test('formulario /contact-us/: no avanza sin elegir, avanza al elegir y valida los campos vacíos sin enviar', async ({ page }) => {
  const g = await guard(page);
  await page.goto('/contact-us/', { waitUntil: 'load' });
  const form = page.locator('form[data-estimate]');
  const stepNum = form.locator('[data-step-num]');
  const next = form.locator('[data-next]');
  await expect(stepNum).toHaveText('1');
  await expect(next).toBeDisabled(); // paso 1 vacío: no se puede seguir

  // 1 → 2: al elegir un servicio avanza solo
  await form.locator('label.tile', { hasText: 'Paving or overlay' }).click();
  await expect(stepNum).toHaveText('2');
  // 2 → 5
  await form.locator('label.tile', { hasText: 'Home driveway' }).click();
  await expect(stepNum).toHaveText('3');
  await form.locator('label.row', { hasText: 'Driveway or small lot' }).click();
  await expect(stepNum).toHaveText('4');
  await form.locator('label.tile', { hasText: 'Just getting prices' }).click();
  await expect(stepNum).toHaveText('5');
  // 5 → 6: la ciudad no avanza sola
  await form.locator('label.chip', { hasText: 'Kuna' }).click();
  await next.click();
  await expect(stepNum).toHaveText('6');

  // Enviar con nombre y teléfono vacíos: error visible, campos marcados, ninguna petición
  await form.locator('[data-submit]').click();
  const error = form.locator('[data-estimate-error]');
  await expect(error).toBeVisible();
  await expect(error).toContainText('Add your name and a phone number');
  await expect(form.locator('input[name="name"]')).toHaveAttribute('aria-invalid', 'true');
  await expect(form.locator('input[name="phone"]')).toHaveAttribute('aria-invalid', 'true');
  await page.waitForTimeout(500);
  expect(g.estimateRequests, 'no sale ninguna petición a /api/estimate').toEqual([]);
  await expect(page.locator('[data-estimate-done]')).toBeHidden();
  expect(g.errors).toEqual([]);
});

test('formulario compacto de servicio: llega con el servicio de la página marcado y pasa al paso 2', async ({ page }) => {
  const g = await guard(page);
  await page.goto('/asphalt-paving/', { waitUntil: 'load' });
  const form = page.locator('form[data-estimate]');
  await expect(form.locator('input[name="service"]:checked')).toHaveValue('Asphalt paving');
  const next = form.locator('[data-next]');
  await expect(next).toBeEnabled();
  await next.click();
  await expect(form.locator('[data-step-num]')).toHaveText('2');
  expect(g.estimateRequests).toEqual([]);
  expect(g.errors).toEqual([]);
});

test('404: una URL que no existe responde 404 con la página propia', async ({ page }) => {
  const g = await guard(page);
  const res = await page.goto('/esta-pagina-no-existe/', { waitUntil: 'load' });
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText("This page isn't on our map");
  await expect(page.locator('header[data-header]')).toBeVisible();
  await expect(page.locator('footer')).toBeAttached();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  // Chrome anota en consola el 404 del propio documento, que es justo lo que se pide aquí; cualquier otro error cuenta
  const own = `${new URL('/esta-pagina-no-existe/', page.url()).href})`;
  expect(g.errors.filter((e) => !(e.includes('status of 404') && e.endsWith(own)))).toEqual([]);
});
