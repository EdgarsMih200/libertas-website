// Adventes 19. durvis: svētku e-kartītes nosūtīšana pa e-pastu (POST /api/advente/kartite).
// Tikai ienākušiem lietotājiem, līdz 10 kartītēm dienā (Cache API skaitītājs), apsveikumā nedrīkst būt saites.
// E-pastā: ainavas attēls assets/advente/kartite/<tema>.jpg (e-pasta klienti nerāda SVG/animāciju) + saite uz dzīvo kartīti.
import { sutit } from './epasts.js';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (msg, status = 400) => json({ error: msg }, status);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const LIMITS = 10;
const SERIF = "Lora, Georgia, 'Times New Roman', serif";
const SANS = "'Source Sans 3', 'Segoe UI', Roboto, Arial, sans-serif";
const ROKRAKSTS = "Caveat, 'Segoe Print', 'Bradley Hand', cursive";
const SKRIPTS = "'Great Vibes', 'Lora', Georgia, serif";

// Tās pašas krāsas kā style.css .adv-kartite--<tema>
const TEMAS = {
  klasika: { bg: '#4A0F1C', ink: '#F6E9D6', muted: '#CBB9A8', accent: '#E9C46A', vards: '#E9C46A', josla: '#E9C46A', fonts: SKRIPTS, izm: 46, valoda: 'visas',
    teksts: 'Lai šie svētki atnes siltumu, gaismu un mierīgus vakarus kopā ar tuvajiem. Paldies, ka esi!' },
  spanu: { bg: '#FBF3E4', ink: '#3B1E2B', muted: '#7A5A62', accent: '#B5302A', vards: '#1F4E8C', josla: '#1F4E8C', fonts: SERIF, izm: 38, stils: 'font-style:italic;font-weight:700;', valoda: 'es',
    teksts: 'Lai tavs jaunais gads ir saulains kā Andalūzija un salds kā turons! Uz tikšanos nākamajā piedzīvojumā.' },
  anglu: { bg: '#F4ECDD', ink: '#2A2A22', muted: '#6E6656', accent: '#1F4D32', vards: '#A4161A', josla: '#A4161A', fonts: SKRIPTS, izm: 50, valoda: 'en',
    teksts: 'Lai Ziemassvētki ir mājīgi — ar karstu tēju, krekeriem un labiem cilvēkiem visapkārt!' },
  ziemelblazma: { bg: '#061527', ink: '#E6F1F7', muted: '#9FB8C8', accent: '#7AF5C0', vards: '#9CE6FF', josla: '#2FD6C9', fonts: SERIF, izm: 46, valoda: 'nb',
    teksts: 'Lai pat garākajā naktī tev pietiek gaismas — un lai debesis tev rāda brīnumus!' },
  skandi: { bg: '#F7F2EA', ink: '#2B2522', muted: '#7D6F66', accent: '#C8102E', vards: '#C8102E', josla: '#C8102E', fonts: SANS, izm: 38, stils: 'font-weight:700;letter-spacing:.12em;text-transform:uppercase;', valoda: 'sv',
    teksts: 'Lai svētki ir vienkārši un mīļi: sveces, piparkūkas un mierīgs prāts.' },
  latvju: { bg: '#F3EDE2', ink: '#23263A', muted: '#6C6A72', accent: '#8E1B2A', vards: '#1B375C', josla: '#8E1B2A', fonts: SERIF, izm: 32, stils: 'font-weight:700;', valoda: 'lv',
    teksts: 'Lai Auseklis tev rāda ceļu un jaunais gads nāk ar spēku, veselību un prieku!' },
};
const SV = {
  lv: ['Priecīgus Ziemassvētkus!', 'un laimīgu Jauno gadu'],
  es: ['¡Feliz Navidad!', 'y próspero Año Nuevo'],
  en: ['Merry Christmas', 'and a Happy New Year'],
  nb: ['God jul', 'og godt nytt år'],
  sv: ['God jul', 'och gott nytt år'],
};
const VISAS = [['es', '¡Feliz Navidad!', 'spāniski'], ['en', 'Merry Christmas!', 'angliski'], ['nb', 'God jul!', 'norvēģiski'], ['sv', 'God jul!', 'zviedriski']];

const tirs = (s, max = 40) => String(s || '').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
const EPASTS_RE = /^[^\s@<>,;"']+@[^\s@<>,;"']+\.[^\s@<>,;"']{2,}$/;
const SAITE_RE = /(https?:|www\.|\b[a-z0-9-]+\.(com|lv|net|org|ru|io|xyz|info|top|link|ly)\b)/i;

const rigasDatums = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Riga' }).format(new Date());

async function limits(userId, max) {
  try {
    const atslega = new Request(`https://kartites-limits.libertas.invalid/${rigasDatums()}/${userId}`);
    const kesa = caches.default;
    const ir = await kesa.match(atslega);
    const sk = ir ? Number(await ir.text()) || 0 : 0;
    if (sk >= max) return -1;
    await kesa.put(atslega, new Response(String(sk + 1), { headers: { 'Cache-Control': 'max-age=90000' } }));
    return max - sk - 1;
  } catch (e) {
    console.error('Kartīšu limits', e);
    return undefined;
  }
}

function saite(origin, k) {
  const q = new URLSearchParams();
  q.set('tema', k.tema);
  if (k.valoda !== TEMAS[k.tema].valoda) q.set('valoda', k.valoda);
  if (k.forma === 'h') q.set('forma', 'h');
  if (k.kam) q.set('kam', k.kam);
  if (k.teksts) q.set('teksts', k.teksts);
  if (k.no) q.set('no', k.no);
  if (!k.sniegs) q.set('sniegs', '0');
  return `${origin}/advente-kartite.html?${q}`;
}

function vestule(origin, k, sutitajs, kopija) {
  const T = TEMAS[k.tema];
  const url = saite(origin, k);
  const teksts = k.teksts || T.teksts;
  const kam = k.kam ? `${k.kam},` : 'Mīļais draugs,';
  let sveiciens;
  if (k.valoda === 'visas') {
    sveiciens = `<p style="margin:0 0 10px;font-family:${T.fonts};font-size:${Math.round(T.izm * .85)}px;line-height:1.1;color:${T.accent};${T.stils || ''}">Priecīgus svētkus!</p>` +
      VISAS.map(([l, v, n]) => `<p lang="${l}" style="margin:0 0 4px;font-family:${SERIF};font-style:italic;font-weight:600;font-size:18px;line-height:1.35;color:${T.ink};">${esc(v)} <span style="font-family:${SANS};font-style:normal;font-weight:400;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:${T.muted};">${n}</span></p>`).join('');
  } else {
    const [v, a] = SV[k.valoda];
    sveiciens = `<p lang="${k.valoda}" style="margin:0;font-family:${T.fonts};font-size:${T.izm}px;line-height:1.1;color:${T.accent};${T.stils || ''}">${esc(v)}</p>` +
      `<p lang="${k.valoda}" style="margin:6px 0 0;font-family:${SERIF};font-style:italic;font-size:19px;color:${T.ink};">${esc(a)}</p>` +
      (k.valoda !== 'lv' ? `<p style="margin:8px 0 0;font-family:${SANS};font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:${T.muted};">Priecīgus Ziemassvētkus un laimīgu Jauno gadu!</p>` : '');
  }
  const ievads = kopija
    ? `Šī ir kopija kartītei, ko nosūtīji uz ${esc(kopija)}.`
    : `<strong>${esc(sutitajs)}</strong> tev sūta svētku kartīti no Libertas adventes kalendāra.`;
  const html = `<!doctype html><html lang="lv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only">
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Great+Vibes&family=Lora:ital,wght@0,400..700;1,400..600&display=swap" rel="stylesheet"><title>Svētku kartīte</title></head>
<body style="margin:0;padding:0;background:#EDE5D8;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(kam)} ${esc(teksts.slice(0, 90))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#EDE5D8;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
  <tr><td style="padding:0 6px 16px;font-family:${SANS};font-size:15px;line-height:1.5;color:#5C554D;">${ievads}</td></tr>
  <tr><td style="background:${T.bg};border-radius:16px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(40,20,10,.45);">
    <a href="${esc(url)}" style="display:block;text-decoration:none;"><img src="${origin}/assets/advente/kartite/${k.tema}.jpg" width="560" alt="" style="display:block;width:100%;max-width:560px;height:auto;border:0;border-radius:16px 16px 0 0;"></a>
    <div style="height:4px;background:${T.josla};line-height:4px;font-size:0;">&nbsp;</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:26px 34px 10px;text-align:center;">${sveiciens}</td></tr>
    <tr><td style="padding:10px 34px 0;font-family:${ROKRAKSTS};font-size:28px;font-weight:600;line-height:1.15;color:${T.vards};">${esc(kam)}</td></tr>
    <tr><td style="padding:8px 34px 0;font-family:${ROKRAKSTS};font-size:23px;font-weight:500;line-height:1.35;color:${T.ink};white-space:pre-line;">${esc(teksts)}</td></tr>
    ${k.no ? `<tr><td style="padding:10px 34px 0;text-align:right;font-family:${ROKRAKSTS};font-size:26px;font-weight:600;color:${T.vards};">— ${esc(k.no)}</td></tr>` : ''}
    <tr><td align="center" style="padding:26px 34px 30px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-radius:999px;background:${T.accent};"><a href="${esc(url)}" style="display:inline-block;padding:12px 26px;font-family:${SANS};font-size:15px;font-weight:700;color:${['klasika', 'ziemelblazma'].includes(k.tema) ? T.bg : '#FFFFFF'};text-decoration:none;border-radius:999px;">Atvērt kartīti ar animāciju</a></td></tr></table>
      <p style="margin:18px 0 0;font-family:${SANS};font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:${T.muted};">Libertas · Adventes kalendārs 2026</p>
    </td></tr></table>
  </td></tr>
  <tr><td style="padding:20px 6px 0;font-family:${SANS};font-size:12px;line-height:1.6;color:#8F877B;">Kartīti izveidoja un nosūtīja ${esc(sutitajs)}, izmantojot libertas.study svētku kartīšu rīku. Atbildi uz šo e-pastu, lai uzrakstītu sūtītājam.<br>© ${new Date().getFullYear()} Libertas · libertas.study</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${kopija ? `Kopija kartītei, ko nosūtīji uz ${kopija}.` : `${sutitajs} tev sūta svētku kartīti no Libertas adventes kalendāra.`}\n\n${kam}\n${teksts}\n${k.no ? `— ${k.no}\n` : ''}\nAtvērt kartīti: ${url}\n\nLibertas · libertas.study`;
  return { subject: kopija ? `Kopija: svētku kartīte uz ${kopija}` : `${sutitajs} tev sūta svētku kartīti`, html, text };
}

export async function kartitesMarsruts(request, env, { user, url }) {
  if (!user) return fail('Lai nosūtītu kartīti pa e-pastu, ienāc ar Google', 401);
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return fail('E-pasta sūtīšana pašlaik nav pieejama', 503);
  let b;
  try { b = await request.json(); } catch { return fail('Nederīgi dati'); }
  const epasts = String(b.epasts || '').trim().toLowerCase();
  if (epasts.length > 120 || !EPASTS_RE.test(epasts)) return fail('Pārbaudi saņēmēja e-pasta adresi');
  const k = {
    tema: TEMAS[b.tema] ? b.tema : 'klasika',
    forma: b.forma === 'h' ? 'h' : 'v',
    kam: tirs(b.kam), no: tirs(b.no), teksts: tirs(b.teksts, 280),
    sniegs: b.sniegs !== false,
  };
  k.valoda = SV[b.valoda] || b.valoda === 'visas' ? b.valoda : TEMAS[k.tema].valoda;
  if (SAITE_RE.test(`${k.kam} ${k.no} ${k.teksts}`)) return fail('Kartītē nevar būt saites vai interneta adreses');
  const atlikusas = await limits(user.id, user.is_admin ? 50 : LIMITS);
  if (atlikusas === -1) return fail(`Šodien jau nosūtīts ${LIMITS} kartīšu — rīt varēsi sūtīt vēl`, 429);
  const sutitajs = k.no || (user.display_name || user.name || '').split(' ')[0] || 'Draugs';
  const ok = await sutit(env, epasts, vestule(url.origin, k, sutitajs), user.email);
  if (!ok) return fail('E-pastu neizdevās nosūtīt. Mēģini vēlāk.', 502);
  if (b.kopija && user.email) await sutit(env, user.email, vestule(url.origin, k, sutitajs, epasts)).catch(() => {});
  return json({ ok: true, atlikusas });
}
