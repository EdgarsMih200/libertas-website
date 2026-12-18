// Sagatavo un pārbauda grupas kursa noslēguma eksāmenu:
//   node riki/gk-eksamens.mjs <kurss>
//   grupu-kursi-saturs/<kurss>/avoti/eksamens.mjs → <kurss>/eksamens.json + eksamens-priekskats.html (ar atbildēm; privāti, nav repo)
// Augšupielāde: node riki/gk-augsupladet.mjs <kurss> eksamens --remote
// Avotā (a/b/c) = varianti; `ne` = formas, kas ir nepareizas (0 punktu), nevis sīka kļūda (puse punktu).
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { vertet, uzdevumaPunkti, maksimums, vertetEksamenu, vajagPunktus } from '../worker/gk-eksamens.js';

const kurss = process.argv[2];
if (!kurss) { console.error('Lietošana: node riki/gk-eksamens.mjs <kurss>'); process.exit(1); }
const DIR = path.join('grupu-kursi-saturs', kurss);
const E = (await import(pathToFileURL(path.resolve(DIR, 'avoti', 'eksamens.mjs')))).default;
const izverst = (s) => {
  const m = s.match(/\(([^()]*\/[^()]*)\)/);
  return m ? m[1].split('/').flatMap((x) => izverst(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))) : [s.replace(/\s+/g, ' ').trim()];
};
const kludas = [], pilns = {};
E.uzdevumi.forEach((u, n) => {
  u.nr = n + 1;
  u.jaut.forEach((j, i) => {
    const kur = `${u.nr}.${i + 1} ${j.q}`;
    if (j.v) {
      if (!(j.a >= 0 && j.a < j.v.length)) kludas.push(kur + ': nav atbildes');
      if (new Set(j.v).size !== j.v.length) kludas.push(kur + ': dubults variants');
    } else {
      j.a = [...new Set(j.a.flatMap(izverst))];
      j.a.forEach((a) => { if (vertet(j, a, E.valoda) !== 1) kludas.push(`${kur}: «${a}» nav 1`); });
      (j.ne || []).forEach((a) => { if (vertet(j, a, E.valoda) !== 0) kludas.push(`${kur}: «${a}» = ${vertet(j, a, E.valoda)}, jābūt 0`); });
    }
    pilns[`${u.nr}.${i}`] = j.v ? j.a : j.a[0];
  });
});
if (vertetEksamenu(E, pilns).punkti !== maksimums(E) || vertetEksamenu(E, {}).punkti !== 0) kludas.push('Kopsumma nesakrīt');
if (kludas.length) { console.error(kludas.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(DIR, 'eksamens.json'), JSON.stringify(E));

const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const jaut = (j) => `<li>${h(j.q)} <small>(${j.p} p.)</small><br>${j.v
  ? j.v.map((v, i) => `<span${i === j.a ? ' class="a"' : ''}>${h(v)}</span>`).join(' · ')
  : `<span class="a">${h(j.a[0])}</span>${j.a.length > 1 ? ` <small>der arī: ${h(j.a.slice(1, 5).join(' / '))}${j.a.length > 5 ? ' …' : ''}</small>` : ''}`}</li>`;
const tabula = (t) => `<table>${t.map((r, i) => `<tr>${r.map((x) => (i ? `<td>${h(x)}</td>` : `<th>${h(x)}</th>`)).join('')}</tr>`).join('')}</table>`;
fs.writeFileSync(path.join(DIR, 'eksamens-priekskats.html'), `<!DOCTYPE html>
<html lang="lv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(E.nosaukums)}</title>
<style>body{font:16px/1.5 "Segoe UI",sans-serif;color:#24211E;background:#F6F1E8;max-width:820px;margin:0 auto;padding:24px}h2{margin:36px 0 8px}section{background:#fff;border:1px solid #ddd3c2;border-radius:10px;padding:14px 18px;margin:12px 0}h3{margin:0}h3 span{float:right;color:#B4502A}li{margin:8px 0}.a{color:#2c6b45;font-weight:600}small{color:#6b6459}table{border-collapse:collapse;margin-top:10px}td,th{border:1px solid #ddd3c2;padding:4px 10px;text-align:left}</style></head><body>
<h1>${h(E.nosaukums)}</h1><p>${E.uzdevumi.length} uzdevumi · ${maksimums(E)} punkti · nokārtots no ${String(vajagPunktus(maksimums(E))).replace('.', ',')} punktiem (vairāk nekā 80 %) · pareizās atbildes zaļas</p>
${E.uzdevumi.map((u) => `${u.dala ? `<h2>${h(u.dala)}</h2>` : ''}<section><h3>${u.nr}. ${h(u.virs)} <span>${uzdevumaPunkti(u)} p.</span></h3><small>${h(u.apr)} · ${u.nod.join('., ')}. nod.</small>${u.teksts ? `<p>${h(u.teksts)}</p>` : ''}${u.tabula ? tabula(u.tabula) : ''}<ol>${u.jaut.map(jaut).join('')}</ol></section>`).join('\n')}
</body></html>`);
console.log(`${E.uzdevumi.length} uzdevumi, ${maksimums(E)} punkti ✓`);
