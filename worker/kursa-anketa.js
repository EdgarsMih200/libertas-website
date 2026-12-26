// Kursa novērtēšanas anketa (kursa-anketa.html?k=<kurss>) — ANONĪMA: neglabā lietotāju, e-pastu, IP vai precīzu laiku (tikai dienu).
// POST /api/kursa-anketa { kurss, atbildes, viltus } — publisks; pieteikta lietotāja sesiju apzināti neizmanto un nesaglabā.
// Admin: GET /api/admin/kursa-anketa, DELETE /api/admin/kursa-anketa/:id
import { irKurss, visiJautajumi, irAtbilde } from '../kursa-anketa-jautajumi.js';
import { parsniegtsLimits } from './aptauja.js';

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});
const fail = (error, status = 400) => json({ error }, status);

async function iesniegt(request, env) {
  let b;
  try { b = await request.json(); } catch { b = null; }
  if (!b || typeof b !== 'object') return fail('Nederīgi dati.');
  if (b.viltus) return json({ ok: true }); // robots
  if (typeof b.kurss !== 'string' || !irKurss(b.kurss)) return fail('Šāda kursa anketas nav.', 404);
  const a = b.atbildes && typeof b.atbildes === 'object' ? b.atbildes : {};
  const r = {};
  for (const q of visiJautajumi(b.kurss)) {
    if (q.ja && !q.ja(a)) continue;
    const v = a[q.id];
    if (irAtbilde(q, v)) r[q.id] = typeof v === 'string' ? v.trim() : v;
    else if (!q.papildus) return fail('Lūdzu, atbildiet uz visiem obligātajiem jautājumiem.');
  }
  if (await parsniegtsLimits(request, 'kursa-anketa')) return fail('Pārāk daudz mēģinājumu no šī tīkla. Lūdzu, mēģiniet vēlāk.', 429);
  const diena = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Riga' });
  await env.DB.prepare('INSERT INTO kursa_anketas (course_id, diena, atbildes) VALUES (?, ?, ?)').bind(b.kurss, diena, JSON.stringify(r)).run();
  return json({ ok: true });
}

async function adminDati(env) {
  const { results } = await env.DB.prepare('SELECT id, course_id, diena, atbildes FROM kursa_anketas ORDER BY id DESC').all();
  return json({ anketas: results.map((r) => {
    let x = {};
    try { x = JSON.parse(r.atbildes); } catch { x = {}; }
    return { ...r, atbildes: x };
  }) });
}

export async function kursaAnketaMarsruts(request, env, { path, method, user }) {
  if (path === '/api/kursa-anketa') return method === 'POST' ? iesniegt(request, env) : fail('Nav atļauts', 405);
  if (!user || !user.is_admin) return fail('Nav piekļuves', 403);
  if (path === '/api/admin/kursa-anketa' && method === 'GET') return adminDati(env);
  const m = path.match(/^\/api\/admin\/kursa-anketa\/(\d+)$/);
  if (m && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM kursa_anketas WHERE id = ?').bind(Number(m[1])).run();
    return adminDati(env);
  }
  return fail('Nav atrasts', 404);
}
