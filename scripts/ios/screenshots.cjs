// App Store screenshots: REAL app screens (production build, real Chromium) at the iPhone 6.9"
// size Apple requires (1320×2868 = 440×956 points at 3×). Supabase is mocked with demo data only:
// no real account, no personal data. Run: npm run ios:screenshots
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path');
const REPO = path.resolve(__dirname, '../..'); const DIST = path.join(REPO, '.shots-build');
const OUT = path.join(REPO, 'docs/app-store/screenshots'); const PORT = 4183; const BASE = `http://localhost:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url'); const exp = Math.floor(Date.now() / 1000) + 3600;
const USER = { id: 'demo', email: 'demo@example.com', aud: 'authenticated', role: 'authenticated' };
const SESSION = { access_token: `${b64({ alg: 'HS256' })}.${b64({ sub: 'demo', exp, role: 'authenticated' })}.s`, refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: exp, user: USER };
const now = Date.now(); const iso = (min) => new Date(now + min * 60_000).toISOString();
const DATA = {
  notes: [
    { id: 'n1', body: 'Idea: a reading club with friends every first Saturday of the month.', title: null, kind: 'idea', is_pinned: true, category_id: 'c2', created_at: iso(-60 * 26), updated_at: iso(-60) },
    { id: 'n2', body: 'Library card number is in the blue folder, top drawer.', title: null, kind: 'personal_info', is_pinned: false, category_id: null, created_at: iso(-60 * 50), updated_at: iso(-60 * 50) },
    { id: 'n3', body: 'Bring sports shoes on Thursday for the match.', title: null, kind: 'note', is_pinned: false, category_id: 'c1', created_at: iso(-60 * 5), updated_at: iso(-60 * 5) },
  ],
  tasks: [
    { id: 't1', title: 'Finish the maths homework', notes: null, status: 'open', priority: 'high', due_date: new Date(now).toISOString().slice(0, 10), category_id: 'c1', created_at: iso(-300), completed_at: null },
    { id: 't2', title: 'Revise the history chapter', notes: null, status: 'open', priority: 'normal', due_date: null, category_id: 'c1', created_at: iso(-200), completed_at: null },
    { id: 't3', title: 'Return the library book', notes: null, status: 'done', priority: 'normal', due_date: null, category_id: null, created_at: iso(-900), completed_at: iso(-100) },
  ],
  reminders: [
    { id: 'r1', title: 'Call the school', notes: null, remind_at: iso(90), timezone: 'UTC', recurrence: 'none', status: 'scheduled', category_id: 'c1', created_at: iso(-30) },
    { id: 'r2', title: 'Water the plants', notes: null, remind_at: iso(60 * 20), timezone: 'UTC', recurrence: 'weekly', status: 'scheduled', category_id: null, created_at: iso(-30) },
  ],
  events: [
    { id: 'e1', title: 'Football match', notes: null, starts_at: iso(60 * 50), ends_at: null, all_day: false, location: 'Stadium', timezone: 'UTC', category_id: null, created_at: iso(-30) },
  ],
  voice_sessions: [], categories: [{ id: 'c1', name: 'School', color: '#8b6cff', is_default: true }, { id: 'c2', name: 'Ideas', color: '#4c6ef5', is_default: false }],
};

async function mock(ctx) {
  await ctx.route('https://mockproj.supabase.co/**', (r) => {
    const req = r.request(); const u = req.url(); const single = (req.headers()['accept'] || '').includes('vnd.pgrst.object');
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*', 'Access-Control-Expose-Headers': 'Content-Range' };
    const j = (b, status = 200) => r.fulfill({ status, contentType: 'application/json', headers: cors, body: JSON.stringify(b) });
    if (req.method() === 'OPTIONS') return r.fulfill({ status: 200, headers: cors });
    if (u.includes('/auth/v1/settings')) return j({ external: { email: true, google: false } });
    if (u.includes('/auth/v1/user')) return j(USER);
    if (u.includes('/auth/v1/token')) return j(SESSION);
    const profile = { id: 'demo', display_name: 'Alex', ui_language: 'en', speech_language: 'auto', speech_languages: [], timezone: 'UTC', daily_briefing_enabled: false };
    if (u.includes('/rest/v1/profiles')) return j(single ? profile : [profile]);
    if (u.includes('/rpc/mvl_my_usage')) return j({ plan: 'free', is_staff: false, is_admin: false, ai_mode: 'admins_only', ai_available: false, captures_used: 0, captures_limit: 7, minutes_used: 0, minutes_limit: 15, max_capture_seconds: 120, resets_at: iso(60 * 24 * 10) });
    if (u.includes('/rest/v1/subscriptions')) return j(single ? null : []);
    if (u.includes('/functions/v1/')) return j({ error: { code: 'not_found' } }, 404);
    const table = (u.match(/\/rest\/v1\/([a-z_]+)/) || [])[1];
    if (table && DATA[table]) return j(DATA[table]);
    return j(u.includes('/rpc/') ? null : []);
  });
}

const SHOTS = [
  ['01-today', '/app', 'light'], ['02-tasks', '/app/tasks', 'light'], ['03-schedule', '/app/schedule', 'light'],
  ['04-notes', '/app/notes', 'light'], ['05-today-dark', '/app', 'dark'], ['06-schedule-dark', '/app/schedule', 'dark'],
];

(async () => {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) throw new Error('Build first: see the ios:screenshots npm script');
  fs.mkdirSync(OUT, { recursive: true });
  const server = spawn('npx', ['vite', 'preview', '--outDir', DIST, '--port', String(PORT), '--strictPort'], { cwd: REPO, stdio: 'ignore', detached: true });
  const stop = () => { try { process.kill(-server.pid, 'SIGTERM'); } catch { /* gone */ } };
  for (let i = 0; i < 40; i++) { try { await fetch(BASE); break; } catch { await sleep(300); } }
  const browser = await chromium.launch(); const report = [];
  try {
    for (const [name, p, scheme] of SHOTS) {
      const ctx = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: scheme, serviceWorkers: 'block' });
      await mock(ctx);
      await ctx.addInitScript((s) => { localStorage.setItem('sb-mockproj-auth-token', JSON.stringify(s)); localStorage.setItem('mvl-onboarded', '1'); }, SESSION);
      const page = await ctx.newPage(); await page.goto(BASE + p); await page.waitForTimeout(1200);
      const text = await page.locator('body').innerText();
      const file = path.join(OUT, `${name}.png`);
      await page.screenshot({ path: file });
      report.push({ name, bad: /undefined|NaN|demo@example\.com/.test(text) });
      await ctx.close();
    }
  } finally { await browser.close(); stop(); }
  console.log(JSON.stringify(report));
  if (report.some((r) => r.bad)) { console.error('A screenshot shows undefined/NaN or an email'); process.exit(1); }
})();
