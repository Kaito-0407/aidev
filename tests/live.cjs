// 本番URLの確認：node tests/live.cjs （JSエラー・はみ出し・表の見切れ・計算表示・リンク）
// 既知の例外（2026-12-17決定）：Cloudflare の Google tag gateway（ゾーン k-web-lab.com 全体の設定）が配信時に差し込む
// インラインスクリプト2つは、CSP（インライン禁止）で止められる。この2つ由来のCSP違反だけを許容する。
// 判定は、違反メッセージのハッシュが、ページ内のゲートウェイ由来スクリプト（下の目印を含むもの）のSHA-256と一致するかで行う。
const crypto = require('crypto');
const { chromium } = require('playwright');
const GATEWAY_MARKS = [/google_tags_first_party/, /'developer_id\.dYzg1YT'/];
const BASE = process.env.BASE || 'https://aidev.k-web-lab.com';
(async () => {
  const b = await chromium.launch();
  for (const [name, vp] of [['PC', { width: 1470, height: 840 }], ['PC1024', { width: 1024, height: 768 }], ['SP', { width: 375, height: 800 }]]) {
    const ctx = await b.newContext({ viewport: vp });
    for (const u of ['/', '/claude-md', '/guide/claude-api-pricing', '/guide/claude-md', '/guide/claude-code-pricing', '/guide/claude-md-vs-agents-md', '/guide/claude-code-usage', '/guide/claude-code-free', '/guide/claude-code-settings']) {
      const p = await ctx.newPage(); const errs = [];
      p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      p.on('response', (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`));
      const res = await p.goto(BASE + u, { waitUntil: 'networkidle' });
      const allowed = new Set((await p.$$eval('script:not([src])', (ss) => ss.map((s) => s.textContent)))
        .filter((s) => GATEWAY_MARKS.some((re) => re.test(s))).map((s) => 'sha256-' + crypto.createHash('sha256').update(s).digest('base64')));
      const known = errs.filter((e) => /Content Security Policy/.test(e) && allowed.has((e.match(/'(sha256-[^']+)'/) || [])[1]));
      for (const k of known) errs.splice(errs.indexOf(k), 1);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const clipped = await p.$$eval('.table-wrap, pre', (ws) => ws.filter((w) => w.scrollWidth > w.clientWidth + 1).length);
      let extra = '';
      if (u === '/') extra = 'total ' + (await p.textContent('#result .big'));
      if (u === '/claude-md') extra = 'lines ' + (await p.textContent('#count'));
      if (res.status() !== 200 || errs.length || over > 0 || clipped) process.exitCode = 1;
      console.log(name, u, res.status(), 'errors', errs.length, errs.join('|'), 'gateway-csp(許容)', known.length, 'overflow', over, 'clipped', clipped, extra, '|', await p.title());
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
})();
