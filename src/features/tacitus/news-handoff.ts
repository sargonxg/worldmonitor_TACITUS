// SPDX-License-Identifier: AGPL-3.0-only
import type { NewsItem } from '@/types';
import { isDesktopRuntime } from '@/services/desktop-runtime';

// Explicit opt-in for the independent web preview; no effect on default/desktop builds.
export function isTacitusHandoffAvailable(): boolean {
  return typeof import.meta.env !== 'undefined'
    && import.meta.env.VITE_ENABLE_TACITUS_HANDOFF === 'true' && !isDesktopRuntime();
}

export function serializeTacitusHeadlines(items: readonly NewsItem[]) {
  return items.filter(item => !item.pubDateMissing && item.pubDate instanceof Date
    && Number.isFinite(item.pubDate.getTime()) && item.title.trim() && item.source.trim()
    && (() => { try {
      const u = new URL(item.link);
      return (u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password;
    } catch { return false; } })())
    .slice(0, 250)
    .map(item => ({
      title: item.title, source: item.source, publisher: item.publisher,
      link: item.link, pubDate: item.pubDate.toISOString(), pubDateMissing: false,
    }));
}

export function downloadTacitusHeadlines(items: readonly NewsItem[]): number {
  const rows = serializeTacitusHeadlines(items);
  if (!rows.length) return 0;
  const raw = JSON.stringify(rows, null, 2);
  if (new TextEncoder().encode(raw).length > 1_000_000) throw new Error('Export exceeds 1 MB');
  const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tacitus-monitor-headlines.json';
  document.body.append(a);
  try { a.click(); } finally {
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return rows.length;
}
