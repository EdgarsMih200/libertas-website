// KURSA NOVĒRTĒŠANAS ANKETA: /kursa-anketa?k=<kurss>. Viena sadaļa ekrānā (kā Google anketā), jautājumi — kursa-anketa-jautajumi.js.
// Anonīma: nesūta ne kontu, ne e-pastu. Melnraksts un atzīme «aizpildīta» ir tikai šajā pārlūkā (localStorage kursaAnketa:<kurss>).
import { KURSI, irKurss, sadalas, irAtbilde, MAX_TEKSTS } from './kursa-anketa-jautajumi.js';

const root = document.getElementById('kursa-anketa');
const kurss = new URLSearchParams(location.search).get('k') || '';
const mazaKustiba = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ATSLEGA = 'kursaAnketa:' + kurss;
const lasit = () => { try { return JSON.parse(localStorage.getItem(ATSLEGA) || 'null') || {}; } catch (e) { return {}; } };
const glabat = (v) => { try { localStorage.setItem(ATSLEGA, JSON.stringify(v)); } catch (e) { /* privātais režīms */ } };

let a = {}, S = [], lapa = 0;
const saglabat = () => glabat({ a, lapa });
const redzams = (q) => !q.ja || q.ja(a);

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function poga(cls, text, onclick) {
  const b = el('button', cls, text);
  b.type = 'button';
  b.addEventListener('click', onclick);
  return b;
}
function ekrans(saturs, ritinat = true) {
  root.textContent = '';
  const k = el('div', 'apt-karte' + (mazaKustiba ? '' : ' apt-ienak'));
  saturs(k);
  root.appendChild(k);
  if (!ritinat) return;
  const h = k.querySelector('h2');
  h.tabIndex = -1;
  h.focus({ preventScroll: true });
  root.scrollIntoView({ block: 'start', behavior: mazaKustiba ? 'auto' : 'smooth' });
}

// ---------- Jautājumu veidi ----------
// Radio/checkbox ar redzamu etiķeti; `izvelets` klasi uztur sinh()
function ievade(tips, nosaukums, cls, saturs) {
  const l = el('label', cls), i = el('input');
  i.type = tips; i.name = nosaukums;
  l.appendChild(i);
  saturs.forEach((x) => l.appendChild(x));
  return [i, l];
}
function grupa(vieta, id, vertibas, taisit, maina) {
  const visi = vertibas.map((v) => {
    const [i, l] = taisit(v);
    i.checked = a[id] === v;
    i.addEventListener('change', () => { a[id] = v; saglabat(); sinh(); maina(); });
    vieta.appendChild(l);
    return [i, l];
  });
  function sinh() { visi.forEach(([i, l]) => l.classList.toggle('ir-izvelets', i.checked)); }
  sinh();
}
const opcijasSaturs = (t) => [el('span', 'apt-opc-zime'), el('span', 'apt-opc-teksts', t)];

function izveles(q, f, maina) {
  const w = el('div', 'apt-izveles');
  if (q.tips === 'viens') {
    grupa(w, q.id, q.opc.map((x) => x.v), (v) => ievade('radio', q.id, 'apt-opc', opcijasSaturs(q.opc.find((x) => x.v === v).t)), maina);
  } else {
    const visi = q.opc.map((x) => {
      const [i, l] = ievade('checkbox', q.id, 'apt-opc', opcijasSaturs(x.t));
      i.checked = (a[q.id] || []).includes(x.v);
      l.classList.toggle('ir-izvelets', i.checked);
      i.addEventListener('change', () => {
        a[q.id] = visi.filter((y) => y[0].checked).map((y) => y[1]);
        l.classList.toggle('ir-izvelets', i.checked);
        saglabat(); maina();
      });
      w.appendChild(l);
      return [i, x.v];
    });
  }
  f.appendChild(w);
}
function skala(q, f, maina) {
  const nps = q.tips === 'nps', zv = q.tips === 'zvaigznes';
  const w = el('div', 'apt-skala' + (nps ? ' apt-skala--nps' : '')), r = el('div', 'apt-skala-rinda');
  grupa(r, q.id, nps ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5],
    (n) => ievade('radio', q.id, 'apt-skala-punkts', [el('span', '', zv ? n + ' ★' : String(n))]), maina);
  w.appendChild(r);
  if (q.galas) {
    const g = el('div', 'apt-skala-galas');
    g.appendChild(el('span', '', (nps ? '0' : '1') + ' – ' + q.galas[0]));
    g.appendChild(el('span', '', (nps ? '10' : '5') + ' – ' + q.galas[1]));
    w.appendChild(g);
  }
  f.appendChild(w);
}
function matrica(q, f, maina) {
  const w = el('div', 'ka-matrica');
  const g = el('div', 'ka-matrica-galva'); g.setAttribute('aria-hidden', 'true');
  g.appendChild(el('span'));
  q.opc.forEach((x) => g.appendChild(el('span', '', x.t)));
  w.appendChild(g);
  q.rindas.forEach((t, n) => {
    const id = q.id + '_' + (n + 1), r = el('div', 'ka-matrica-rinda');
    r.setAttribute('role', 'radiogroup'); r.setAttribute('aria-label', t); r.dataset.rinda = id;
    r.appendChild(el('span', 'ka-matrica-tema', t));
    grupa(r, id, q.opc.map((x) => x.v), (v) => ievade('radio', id, 'ka-matrica-opc', opcijasSaturs(q.opc.find((x) => x.v === v).t)),
      () => { r.classList.remove('ir-kluda'); maina(); });
    w.appendChild(r);
  });
  f.appendChild(w);
}
function teksts(q, f, maina) {
  const i = el(q.tips === 'rinda' ? 'input' : 'textarea', 'apt-ievade' + (q.tips === 'rinda' ? '' : ' apt-ievade--teksts'));
  if (q.tips === 'rinda') i.type = 'text';
  i.maxLength = q.tips === 'rinda' ? 500 : MAX_TEKSTS;
  i.placeholder = 'Jūsu atbilde';
  i.setAttribute('aria-labelledby', 'ka-' + q.id);
  i.value = a[q.id] || '';
  i.addEventListener('input', () => { a[q.id] = i.value; saglabat(); maina(); });
  f.appendChild(i);
}

const trukstosasRindas = (q) => q.rindas.map((_, n) => q.id + '_' + (n + 1)).filter((id) => !irAtbilde({ tips: 'viens', opc: q.opc }, a[id]));
const pilns = (q) => !redzams(q) || q.papildus || (q.tips === 'matrica' ? !trukstosasRindas(q).length : irAtbilde(q, a[q.id]));

function jautajums(q, atjaunot) {
  const izvele = !['rinda', 'teksts', 'matrica'].includes(q.tips);
  const f = el(izvele ? 'fieldset' : 'div', 'ka-jaut');
  const h = el(izvele ? 'legend' : 'p', 'ka-jaut-teksts', q.teksts);
  h.id = 'ka-' + q.id;
  if (q.papildus) h.appendChild(el('span', 'ka-neoblig', ' (nav obligāts)'));
  f.appendChild(h);
  if (q.apaksa) f.appendChild(el('p', 'ka-apaksa', q.apaksa));
  const kl = el('p', 'apt-kluda'); kl.hidden = true;
  const maina = () => { if (pilns(q)) { kl.hidden = true; f.classList.remove('ir-kluda'); } atjaunot(); };
  if (q.tips === 'matrica') matrica(q, f, maina);
  else if (q.opc) izveles(q, f, maina);
  else if (q.tips === 'rinda' || q.tips === 'teksts') teksts(q, f, maina);
  else skala(q, f, maina);
  f.appendChild(kl);
  return { q, f, parbaudit() {
    const ok = pilns(q);
    kl.hidden = ok; f.classList.toggle('ir-kluda', !ok);
    if (!ok) kl.textContent = q.tips === 'matrica' ? 'Lūdzu, novērtējiet visas tēmas.' : 'Lūdzu, atbildiet uz šo jautājumu.';
    if (q.tips === 'matrica') { const t = trukstosasRindas(q); f.querySelectorAll('[data-rinda]').forEach((r) => r.classList.toggle('ir-kluda', t.includes(r.dataset.rinda))); }
    return ok;
  } };
}

// ---------- Ekrāni ----------
function sakums(ritinat) {
  const ir = Object.keys(a).length > 0;
  ekrans((k) => {
    k.appendChild(el('h2', 'apt-virsraksts apt-virsraksts--liels', 'Labdien, studējošie!'));
    k.appendChild(el('p', 'apt-teksts', `Paldies par neformālās izglītības programmas “${KURSI[kurss].nosaukums}” apguvi! Lai nodrošinātu kvalitatīvu kursa noslēgumu un atgriezeniskās saites sniegšanu un nākotnē uzlabotu kursa apguves procesu, lūgums aizpildīt šo novērtēšanas anketu!`));
    k.appendChild(el('p', 'apt-teksts', 'Anketa ir pilnībā anonīma, un tās izpilde aizņems aptuveni 10–15 minūtes.'));
    k.appendChild(el('p', 'apt-teksts', 'Lai veiksmīga turpmāka valodas apguve!'));
    const p = el('div', 'apt-pogas apt-pogas--sakums');
    p.appendChild(poga('apt-poga apt-poga--galvena', ir ? 'Turpināt, kur paliku' : 'Sākt anketu', () => rada(lapa)));
    if (ir) p.appendChild(poga('apt-poga', 'Sākt no jauna', () => { a = {}; rada(0); }));
    k.appendChild(p);
    const pr = el('p', 'apt-teksts apt-teksts--kluss apt-teksts--mazs', 'Kā apstrādājam atbildes: ');
    const s = el('a', '', 'privātuma politika'); s.href = 'noteikumi.html#kursa-anketa'; s.target = '_blank'; s.rel = 'noopener';
    pr.appendChild(s);
    k.appendChild(pr);
  }, ritinat);
}

function rada(n) {
  lapa = n;
  saglabat();
  const s = S[n], pedeja = n === S.length - 1;
  ekrans((k) => {
    const g = el('div', 'apt-galva');
    g.appendChild(el('span', 'apt-dala', KURSI[kurss].isais));
    g.appendChild(el('span', 'apt-skaits', (n + 1) + ' / ' + S.length));
    k.appendChild(g);
    const j = el('div', 'apt-progress'), aizp = el('span', 'apt-progress-aizpildijums');
    j.setAttribute('role', 'progressbar'); j.setAttribute('aria-label', 'Anketas progress');
    j.setAttribute('aria-valuemin', '0'); j.setAttribute('aria-valuemax', String(S.length)); j.setAttribute('aria-valuenow', String(n + 1));
    aizp.style.width = (n + 1) / S.length * 100 + '%';
    j.appendChild(aizp); k.appendChild(j);
    k.appendChild(el('h2', 'apt-virsraksts', s.virsraksts));

    const form = el('form', 'apt-forma'); form.noValidate = true;
    const redzamiba = () => J.forEach((x) => { x.f.hidden = !redzams(x.q); });
    const J = s.jaut.map((q) => jautajums(q, () => redzamiba()));
    J.forEach((x) => form.appendChild(x.f));
    redzamiba();
    const slazds = el('input', 'apt-slazds'); slazds.type = 'text'; slazds.name = 'majaslapa_url'; slazds.tabIndex = -1; slazds.autocomplete = 'off'; slazds.setAttribute('aria-hidden', 'true');
    if (pedeja) form.appendChild(slazds);
    const kluda = el('p', 'apt-kluda'); kluda.hidden = true; kluda.setAttribute('role', 'alert');
    form.appendChild(kluda);
    const p = el('div', 'apt-pogas');
    p.appendChild(poga('apt-poga apt-poga--atpakal', '← Atpakaļ', () => (n ? rada(n - 1) : sakums(true))));
    const t = el('button', 'apt-poga apt-poga--galvena', pedeja ? 'Iesniegt' : 'Tālāk →'); t.type = 'submit';
    p.appendChild(t); form.appendChild(p);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const slikts = J.filter((x) => !x.parbaudit())[0];
      if (slikts) {
        const m = slikts.f.querySelector('.ka-matrica-rinda.ir-kluda') || slikts.f;
        m.scrollIntoView({ block: 'center', behavior: mazaKustiba ? 'auto' : 'smooth' });
        m.querySelector('input, textarea').focus({ preventScroll: true });
        return;
      }
      if (pedeja) iesniegt(t, kluda, slazds.value); else rada(n + 1);
    });
    k.appendChild(form);
  });
}

function iesniegt(btn, kluda, viltus) {
  btn.disabled = true; btn.textContent = 'Sūta…'; kluda.hidden = true;
  window.LIB.api('POST', '/api/kursa-anketa', { kurss, atbildes: a, viltus }).then(() => {
    glabat({ gatavs: true });
    paldies();
  }).catch((e) => {
    btn.disabled = false; btn.textContent = 'Iesniegt';
    kluda.textContent = e.message || 'Neizdevās nosūtīt. Lūdzu, mēģiniet vēlreiz.';
    kluda.hidden = false;
  });
}

function paldies(ritinat = true) {
  ekrans((k) => {
    k.classList.add('apt-karte--paldies');
    const E = window.EMPANADILLO;
    if (E && E.svg) {
      const v = el('div', 'apt-empa apt-empa--paldies');
      v.innerHTML = E.svg('vicina', { shadow: false, animate: false }); // statisks SVG no empanadillo.js
      k.appendChild(v);
    }
    k.appendChild(el('h2', 'apt-virsraksts apt-virsraksts--liels', '¡Muchas gracias!'));
    k.appendChild(el('p', 'apt-teksts', 'Paldies! Jūsu anketa ir saņemta.'));
    const s = el('a', 'apt-poga apt-poga--galvena', 'Uz sākumlapu'); s.href = 'index.html';
    const p = el('div', 'apt-pogas apt-pogas--sakums'); p.appendChild(s); k.appendChild(p);
  }, ritinat);
}

if (irKurss(kurss)) {
  document.getElementById('ka-virsraksts').textContent = `Neformālās izglītības programmas “${KURSI[kurss].nosaukums}” novērtēšanas anketa`;
  S = sadalas(kurss);
  const m = lasit();
  if (m.gatavs) paldies(false);
  else {
    a = m.a && typeof m.a === 'object' ? m.a : {};
    lapa = S[m.lapa] ? m.lapa : 0;
    sakums(false);
  }
} else {
  ekrans((k) => {
    k.appendChild(el('h2', 'apt-virsraksts', 'Anketa nav atrasta'));
    k.appendChild(el('p', 'apt-teksts', 'Lūdzu, atveriet saiti tieši tādu, kādu to saņēmāt.'));
  }, false);
}
