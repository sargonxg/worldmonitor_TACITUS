// SPDX-License-Identifier: AGPL-3.0-only
import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('all five analytical views, exports, and evidence filtering', async ({ page }) => {
  const errors = [], external = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (!request.url().startsWith('http://127.0.0.1:8765/') && !request.url().startsWith('blob:')) external.push(request.url());
  });
  await page.goto('/tacitus/index.html');
  await expect(page.locator('#status')).toContainText('Validated: 0');
  await page.locator('#sample').click();
  await expect(page.locator('#status')).toContainText('Validated: 3');
  await expect(page.locator('#result')).toContainText('Importer A');
  await page.locator('[data-tool=frames]').click();
  await expect(page.locator('table')).toContainText('Commercial stability');
  await page.locator('[data-tool=scenarios]').click();
  await expect(page.locator('#result')).toContainText('40% offset → 18% residual exposure');
  await page.locator('[data-tool=dependencies]').click();
  await expect(page.locator('#result')).toContainText('40% baseline supply remains');
  await expect(page.locator('#result')).toContainText('HHI 4450');
  await page.locator('[data-tool=brief]').click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Markdown' }).click();
  const brief = await download;
  expect(await readFile(await brief.path(), 'utf8')).toContain('## Evidence');
  await page.locator('#evidence-filter').fill('Statistical');
  await expect(page.locator('#evidence article')).toHaveCount(1);
  await page.locator('#evidence-filter').fill('');
  await page.locator('#evidence-order').selectOption('oldest');
  await expect(page.locator('#evidence article').first()).toContainText('E1');
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test('manual evidence, actors and claims; import, export, reject invalid JSON', async ({ page }) => {
  await page.goto('/tacitus/index.html');
  await page.locator('#sample').click();
  await page.locator('#record-kind').selectOption('evidence');
  const evidence = { source: 'Test report', publisher: 'Test publisher', origin: 'unknown', date: '2026-12-09', excerpt: 'Test excerpt', url: 'https://example.org/report' };
  for (const [key,value] of Object.entries(evidence)) await page.locator('#field-'+key).fill(value);
  await page.getByRole('button',{name:'Add to case'}).click();
  await expect(page.locator('#status')).toContainText('Added evidence record E4');
  await page.locator('#record-kind').selectOption('actors');
  for (const [key,value] of Object.entries({name:'Actor C',interest:'Cooperation',constraint:'Budget',evidence:'E4'})) await page.locator('#field-'+key).fill(value);
  await page.getByRole('button',{name:'Add to case'}).click();
  await expect(page.locator('#status')).toContainText('Added actors record A3');
  await page.locator('#record-kind').selectOption('claims');
  await page.locator('#field-actor').selectOption('A3');
  await page.locator('#field-text').fill('A statement');
  await page.locator('#field-frame').fill('Cooperation');
  await page.locator('#field-evidence').fill('E4');
  await page.getByRole('button',{name:'Add to case'}).click();
  await expect(page.locator('#status')).toContainText('Added claims record C3');
  await page.getByText('Import serialized monitor headlines',{exact:true}).click();
  const items = [
    {title:'Imported headline',source:'Feed',link:'https://example.org/news',pubDate:'2026-12-09T00:00:00Z'},
    {title:'Bad date',source:'Feed',link:'https://example.org/bad',pubDate:'2026-12-09',pubDateMissing:true},
  ];
  const raw = JSON.stringify(items);
  await page.locator('#news-file').setInputFiles({name:'news.json',mimeType:'application/json',buffer:Buffer.from(raw)});
  await expect(page.locator('#status')).toContainText('Imported 1 headlines; 0 duplicates; 1 rejected');
  await page.locator('#news-json').fill(raw);
  await page.locator('#import-news').click();
  await expect(page.locator('#status')).toContainText('Imported 0 headlines; 1 duplicates; 1 rejected');
  const download = page.waitForEvent('download');
  await page.locator('#export').click();
  const exported = await readFile(await (await download).path());
  expect(JSON.parse(exported.toString()).evidence).toHaveLength(5);
  await page.locator('#blank').click();
  await expect(page.locator('#status')).toContainText('Validated: 0');
  await page.locator('#case-file').setInputFiles({name:'case.json',mimeType:'application/json',buffer:exported});
  await expect(page.locator('#status')).toContainText('Case imported and validated');
  await expect(page.locator('#case-counts')).toContainText('5 evidence');
  await page.getByText('Advanced case JSON',{exact:true}).click();
  await page.locator('#case').fill('{bad');
  await page.locator('#run').click();
  await expect(page.locator('#status')).toContainText('Case rejected');
  await expect(page.locator('#result')).toContainText('Analyze a valid case');
});

test('mobile layout stays within viewport', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/tacitus/index.html');
  await page.locator('#sample').click();
  await page.locator('[data-tool=frames]').click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
