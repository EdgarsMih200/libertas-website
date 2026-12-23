// Izsniegto apliecību reģistrs (tikai administratoram): apliecibas.html saglabā, admin.html#apliecibas rāda.
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (msg, status = 400, papildus = {}) => json({ error: msg, ...papildus }, status);
const str = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const VEIDNES = { a1: 'Spāņu valodas pamati (A1)', a2: 'Spāņu valodas pamati (A2)', b11: 'Spāņu valoda (B1.1)' };
const DZIMTES = ['apguvis', 'apguvusi', 'apguvis/usi'];

export async function apliecibasMarsruts(request, env, { path, method, user }) {
  if (!user?.is_admin) return fail('Nav piekļuves', 403);

  if (path === '/api/admin/apliecibas') {
    if (method === 'GET') {
      const { results } = await env.DB.prepare('SELECT * FROM apliecibas ORDER BY izsniegta_at DESC, id DESC').all();
      return json({ apliecibas: results });
    }
    if (method === 'POST') {
      const b = await request.json().catch(() => null) || {};
      const nr = str(b.nr, 40), vards = str(b.vards, 120), veidne = b.veidne;
      if (!Object.hasOwn(VEIDNES, veidne)) return fail('Nezināma veidne');
      if (!nr || !vards) return fail('Vajadzīgs vārds un reģistrācijas numurs');
      const b11 = veidne === 'b11';
      const dzimte = DZIMTES.includes(b.dzimte) ? b.dzimte : DZIMTES[2];
      const programma = (b11 && str(b.programma, 160)) || VEIDNES[veidne];
      const stundas = (b11 && Number.parseInt(b.stundas, 10)) || 42;
      const rezultati = b11 && typeof b.rezultati === 'string' ? b.rezultati.trim().slice(0, 4000) : null;
      const esosa = await env.DB.prepare('SELECT id, vards FROM apliecibas WHERE nr = ?').bind(nr).first();
      if (esosa && esosa.vards !== vards && !b.aizvietot) return fail(`Numurs ${nr} jau izsniegts: ${esosa.vards}`, 409, { aiznemts: esosa.vards });
      // tas pats numurs = labojums vai atkārtota lejupielāde: izsniegšanas datums paliek
      const now = new Date().toISOString();
      const r = await env.DB.prepare(
        `INSERT INTO apliecibas (nr, veidne, vards, dzimte, programma, stundas, rezultati, izsniegta_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(nr) DO UPDATE SET veidne = excluded.veidne, vards = excluded.vards, dzimte = excluded.dzimte, programma = excluded.programma,
           stundas = excluded.stundas, rezultati = excluded.rezultati, labota_at = excluded.izsniegta_at
         RETURNING *`
      ).bind(nr, veidne, vards, dzimte, programma, stundas, rezultati, now).first();
      return json({ aplieciba: r });
    }
  }
  const m = path.match(/^\/api\/admin\/apliecibas\/(\d+)$/);
  if (m && method === 'DELETE') {
    const r = await env.DB.prepare('DELETE FROM apliecibas WHERE id = ?').bind(Number(m[1])).run();
    return r.meta.changes ? json({ ok: true }) : fail('Apliecība nav atrasta', 404);
  }
  return null;
}
