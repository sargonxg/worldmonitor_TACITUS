// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { scanText } from '../scripts/tacitus/audit-origins.mjs';
test('audit classifies upstream source, product, auth and MCP references without printing query secrets',()=>{
 const r=scanText('src/test.ts','Original: https://github.com/koala73/worldmonitor\nhttps://www.worldmonitor.app/dashboard\nOAuth https://clerk.worldmonitor.app/sign-in?token=DO_NOT_PRINT\nMCP https://worldmonitor.app/mcp');
 assert.deepEqual(r.map(x=>x.category),['upstream-source-review','public-link-review','auth-billing-security','protocol-discovery-review']);
 assert.ok(!JSON.stringify(r).includes('DO_NOT_PRINT'));
});
test('independent and third-party links are not upstream matches',()=>{
 assert.deepEqual(scanText('public/tacitus/home.html','https://observatory.tacitus.me https://example.org'),[]);
});
