// Grupas kursa noslēguma eksāmens: automātiska vērtēšana ar daļējiem punktiem un mēģinājumu noteikumi.
// Saturs (ar atbildēm) ir tikai KV `saturs/<kurss>/eksamens` — ne repo; studentam atbildes sūta tikai pēc nokārtošanas.
// Nokārtots = VAIRĀK nekā 80 % punktu; citādi nākamais mēģinājums pēc 24 h (laiku pārbauda serveris).
// Saturu pārbauda un sagatavo riki/gk-eksamens.mjs.

export const SLIEKSNIS = 80; // %
export const GAIDIT_MS = 24 * 60 * 60 * 1000;

// ---------- vērtēšana ----------
// Angļu īsās formas = pilnās (don't = do not, I'm = I am); piederības 's paliek
const PILNAS = [[/\bcan(?:'t|not)\b/g, 'can not'], [/n't\b/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'d\b/g, ' would'],
  [/\b(he|she|it|that|this|what|where|who|how|when|there|here)'s\b/g, '$1 is']];
// aizmirsts apostrofs (dont, im) = sīka kļūda
const BEZ_APOSTROFA = [[/\bcant\b/g, 'can not'], [/\b(do|does|is|are|has|have)nt\b/g, '$1 not'], [/\bim\b/g, 'i am'], [/\bid\b/g, 'i would'], [/\bive\b/g, 'i have'],
  [/\b(he|she|what|where)s\b/g, '$1 is'], [/\b(they|you)re\b/g, '$1 are']];
const aizstat = (s, likumi) => likumi.reduce((r, [a, b]) => r.replace(a, b), s);
const normet = (s, valoda) => norm(valoda === 'en' ? aizstat(String(s ?? '').toLowerCase().replace(/[’‘´`]/g, "'"), PILNAS) : s);
const norm = (s) => String(s ?? '').toLowerCase().normalize('NFC').replace(/[.,!?¡¿;:"'’«»“”()…]/g, ' ').replace(/\s+/g, ' ').trim();
const bezAkc = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ARTIKULI = { es: /^(el|la|los|las|un|una|unos|unas) (?=\S)/, en: /^(an?|the|to) (?=\S)/ };

// Damerau–Levenšteina attālums; der gan burtiem (virkne), gan vārdiem (masīvs)
function attalums(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
const pielaide = (n) => (n <= 3 ? 0 : n <= 8 ? 1 : 2);

// 1 = pareizi, 0.5 = sīka kļūda (garumzīme, ñ, drukas kļūda, nepareizs artikuls), 0 = nepareizi
export function vertet(j, atb, valoda = 'es') {
  if (j.v) return Number.isInteger(atb) && atb === j.a ? 1 : 0;
  const ARTIKULS = ARTIKULI[valoda] || ARTIKULI.es;
  let a = normet(atb, valoda);
  if (!a) return 0;
  let der = j.a.map((x) => normet(x, valoda));
  if (der.includes(a)) return 1;
  if (j.vards) { // atsevišķs vārds: artikulu var nerakstīt, bet nepareizs artikuls = sīka kļūda
    const art = (a.match(ARTIKULS) || [])[1];
    a = a.replace(ARTIKULS, '');
    const PARI = { el: 'un', la: 'una', los: 'unos', las: 'unas' };
    const pareizs = !art || (valoda === 'en' ? !/^an?$/.test(art) || (art === 'an') === /^[aeiou]/.test(a) : der.some((v) => { const m = v.match(ARTIKULS); return m && v.replace(ARTIKULS, '') === a && PARI[m[1]] === art; }));
    der = der.map((v) => v.replace(ARTIKULS, ''));
    if (der.includes(a)) return pareizs ? 1 : 0.5;
  }
  const b = valoda === 'en' ? aizstat(bezAkc(a), BEZ_APOSTROFA) : bezAkc(a), bv = der.map(bezAkc);
  if (bv.includes(b)) return 0.5;
  if ((j.ne || []).some((n) => bezAkc(normet(n, valoda)) === b)) return 0; // cita forma, nevis drukas kļūda
  if (bv.some((v) => attalums(v, b) <= pielaide(v.length))) return 0.5;
  if (j.teikums && bv.some((v) => attalums(v.split(' '), b.split(' ')) <= 1)) return 0.5; // viens nepareizs vai izlaists vārds
  return 0;
}
export const uzdevumaPunkti = (u) => u.jaut.reduce((s, j) => s + j.p, 0);
export const maksimums = (E) => E.uzdevumi.reduce((s, u) => s + uzdevumaPunkti(u), 0);
export const irNokartots = (punkti, max) => punkti * 100 > max * SLIEKSNIS;
// Mazākais punktu skaits, ar ko eksāmens ir nokārtots (punkti ir ar soli 0,5)
export const vajagPunktus = (max) => Math.floor(max * SLIEKSNIS / 50) / 2 + 0.5;

// atbildes: {"<uzd>.<jaut>": teksts | varianta nr}
export function vertetEksamenu(E, atbildes) {
  const pa = {};
  let punkti = 0;
  E.uzdevumi.forEach((u) => u.jaut.forEach((j, i) => { const k = `${u.nr}.${i}`; pa[k] = j.p * vertet(j, atbildes[k], E.valoda); punkti += pa[k]; }));
  const max = maksimums(E);
  return { punkti, max, pa, nokartots: irNokartots(punkti, max) };
}

// Uzdevumi bez atbildēm (eksāmena laikā)
const bezAtbildem = (E) => E.uzdevumi.map((u) => ({ ...u, jaut: u.jaut.map(({ q, p, v }) => ({ q, p, v })) }));
// Uzdevumi ar pareizajām atbildēm (pasniedzējam vai pēc nokārtošanas)
const arAtbildem = (E) => E.uzdevumi.map((u) => ({ ...u, jaut: u.jaut.map((j) => ({ q: j.q, p: j.p, v: j.v, pareiza: j.v ? j.v[j.a] : j.a[0] })) }));

// ---------- API ----------
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (msg, status = 400) => json({ error: msg }, status);
function tirit(E, b) {
  const r = {}, src = b && typeof b === 'object' ? b : {};
  E.uzdevumi.forEach((u) => u.jaut.forEach((j, i) => {
    const k = `${u.nr}.${i}`, v = src[k];
    if (j.v) { if (Number.isInteger(v) && v >= 0 && v < j.v.length) r[k] = v; }
    else if (typeof v === 'string' && v.trim()) r[k] = v.slice(0, 300);
  }));
  return r;
}

// P = piekluve() rezultāts; P.students = pasniedzējs «studenta skatā» (izmēģinājums bez 24 h gaidīšanas un paziņojumiem)
export async function eksamens(request, env, user, kurss, P, darbiba, pazinotNokartots) {
  if (!P.ok) return fail('Nav piekļuves', 403);
  if (!P.telpa) return fail('Kursa telpa nav izveidota', 404);
  const E = await env.GK_FAILI.get(`saturs/${kurss}/eksamens`, 'json');
  if (!E) return fail('Šim kursam nav eksāmena', 404);
  const metode = request.method, redzams = !!P.telpa.eksamens;
  const info = { nosaukums: E.nosaukums, valoda: E.valoda || 'es', max: maksimums(E), vajag: vajagPunktus(maksimums(E)), uzdevumu: E.uzdevumi.length, redzams };
  const kermenis = async () => { try { const b = await request.json(); return b && typeof b === 'object' ? b : {}; } catch { return {}; } };

  if (P.pasniedzejs) {
    if (metode === 'GET' && !darbiba) {
      const { results } = await env.DB.prepare(
        `SELECT m.id, m.punkti, m.max, m.nokartots, m.iesniegts_at, COALESCE(u.display_name, u.name) AS name, u.email
         FROM gk_eksamena_meginajumi m JOIN users u ON u.id = m.user_id
         WHERE m.course_id = ? AND m.izmeginajums = 0 AND m.iesniegts_at IS NOT NULL ORDER BY m.iesniegts_at DESC`
      ).bind(kurss).all();
      return json({ ...info, pasniedzejs: true, uzdevumi: arAtbildem(E), rezultati: results });
    }
    if (metode === 'PATCH' && !darbiba) {
      const b = await kermenis();
      await env.DB.prepare('UPDATE gk_kursi SET eksamens = ? WHERE course_id = ?').bind(b.redzams ? 1 : 0, kurss).run();
      return json({ ok: true, redzams: !!b.redzams });
    }
    return fail('Nav atrasts', 404);
  }

  const izm = P.students ? 1 : 0;
  const { results: mani } = await env.DB.prepare(
    'SELECT * FROM gk_eksamena_meginajumi WHERE user_id = ? AND course_id = ? AND izmeginajums = ? ORDER BY id'
  ).bind(user.id, kurss, izm).all();
  const atverts = mani.find((m) => !m.iesniegts_at);
  const iesniegti = mani.filter((m) => m.iesniegts_at);
  const pedejais = iesniegti[iesniegti.length - 1];
  const nokartots = iesniegti.find((m) => m.nokartots);
  if (!redzams && !izm && !nokartots) return fail('Eksāmens vēl nav atvērts', 403);
  const atkal = pedejais && !pedejais.nokartots && !izm ? new Date(Date.parse(pedejais.iesniegts_at) + GAIDIT_MS).toISOString() : null;
  const gaida = !!atkal && Date.parse(atkal) > Date.now();
  const rezultats = (m) => ({ punkti: m.punkti, max: m.max, nokartots: !!m.nokartots, iesniegts_at: m.iesniegts_at });

  if (metode === 'GET' && !darbiba) {
    if (nokartots) {
      return json({ ...info, stavoklis: 'nokartots', izmeginajums: !!izm, rezultats: rezultats(nokartots),
        uzdevumi: arAtbildem(E), atbildes: JSON.parse(nokartots.atbildes || '{}'), pa: JSON.parse(nokartots.vertejums || '{}') });
    }
    if (atverts) return json({ ...info, stavoklis: 'iesakts', uzdevumi: bezAtbildem(E), atbildes: JSON.parse(atverts.atbildes || '{}') });
    return json({ ...info, stavoklis: gaida ? 'gaida' : 'var_sakt', rezultats: pedejais ? rezultats(pedejais) : null, atkal_at: gaida ? atkal : null });
  }
  if (metode === 'POST' && darbiba === 'sakt') {
    if (nokartots && !izm) return fail('Eksāmens jau ir nokārtots', 409);
    if (gaida) return fail('Eksāmenu varēs kārtot atkārtoti 24 stundas pēc iepriekšējā mēģinājuma', 409);
    if (nokartots) await env.DB.prepare('DELETE FROM gk_eksamena_meginajumi WHERE user_id = ? AND course_id = ? AND izmeginajums = 1').bind(user.id, kurss).run();
    // daļēji unikālais indekss neļauj divus atvērtus mēģinājumus
    await env.DB.prepare('INSERT OR IGNORE INTO gk_eksamena_meginajumi (user_id, course_id, izmeginajums, atbildes, sakts_at) VALUES (?, ?, ?, ?, ?)')
      .bind(user.id, kurss, izm, '{}', new Date().toISOString()).run();
    return json({ ok: true });
  }
  if (metode === 'PUT' && !darbiba) { // melnraksts
    if (!atverts) return fail('Nav iesākta mēģinājuma', 409);
    const b = await kermenis();
    await env.DB.prepare('UPDATE gk_eksamena_meginajumi SET atbildes = ? WHERE id = ? AND iesniegts_at IS NULL').bind(JSON.stringify(tirit(E, b.atbildes)), atverts.id).run();
    return json({ ok: true });
  }
  if (metode === 'POST' && darbiba === 'iesniegt') {
    if (!atverts) return fail('Nav iesākta mēģinājuma', 409);
    const atb = tirit(E, (await kermenis()).atbildes);
    const v = vertetEksamenu(E, atb);
    const r = await env.DB.prepare('UPDATE gk_eksamena_meginajumi SET atbildes = ?, vertejums = ?, punkti = ?, max = ?, nokartots = ?, iesniegts_at = ? WHERE id = ? AND iesniegts_at IS NULL')
      .bind(JSON.stringify(atb), JSON.stringify(v.pa), v.punkti, v.max, v.nokartots ? 1 : 0, new Date().toISOString(), atverts.id).run();
    if (!r.meta.changes) return fail('Eksāmens jau iesniegts', 409);
    if (v.nokartots && !izm) pazinotNokartots(v);
    return json({ ok: true, nokartots: v.nokartots });
  }
  return fail('Nav atrasts', 404);
}
