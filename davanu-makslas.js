// DĀVANU KARŠU ZĪMĒJUMI (tirdzins.html, davanu-karte.html; ielādē pirms tirdzins.js).
// window.DK_MAKSLAS[dizains] = { svg: visa karte 1000×488, josla: viewBox aizmugures apakšējai joslai, raksta: true = raksts norauj daļā }.
// Krāsas: style.css .dk-bilete--<dizains>; e-pastā: worker/davanas.js BIL. Paraugi: docs/redesign/davanu-kartes-2.html.
{
const svg = s => `<svg class="dk-makslas" viewBox="0 0 1000 488" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
const grad = (id, ...k) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${k.map((c, i) => `<stop offset="${i / (k.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;

/* ---- Saulriets ---- */
const lapa = (a, g) => { const r = a * Math.PI / 180, x = Math.cos(r) * g, y = Math.sin(r) * g, mx = x * .55, my = y * .55 - g * .34; return `M0 0Q${mx} ${my} ${x} ${y + g * .22}Q${mx} ${my + g * .24} 0 0Z`; };
const palma = (x, y, m, h, l) => `<g transform="translate(${x} ${y}) scale(${m})" fill="#2B1024"><path d="M-9 ${h}Q${l} ${h / 2} -4 0L5 0Q${l + 14} ${h / 2} 11 ${h}Z"/><path d="${[[-175, 92], [-150, 96], [-115, 74], [-68, 76], [-32, 98], [-5, 94], [22, 70], [158, 70]].map(p => lapa(...p)).join('')}"/></g>`;
const SAULRIETS = svg(`<defs>${grad('a1', '#5E1C3D', '#B93F3D', '#F9A85A')}${grad('a2', '#FFF0C4', '#FFCB6E')}${grad('a3', '#E9805A', '#7B2A49')}</defs>
<path fill="url(#a1)" d="M0 0H1000V352H0Z"/><circle cx="592" cy="296" r="98" fill="#FFC675" opacity=".3"/><circle cx="592" cy="296" r="80" fill="url(#a2)"/>
<path fill="#A63A4B" d="M0 344C70 338 130 332 190 316C236 303 268 288 290 284Q302 281 309 286L320 284Q330 283 340 291C376 313 430 330 500 338C640 346 860 330 1000 340V356H0Z"/>
<path fill="#7F2A48" d="M320 284Q330 283 340 291C376 313 430 330 500 338L520 356H352C340 336 346 322 332 308C324 300 326 292 320 284Z"/>
<path fill="url(#a3)" d="M0 346H1000V420H0Z"/><path fill="#FFDE98" opacity=".85" d="M530 353h126v5H530ZM548 364h96v4h-96ZM518 374h84v4h-84ZM622 374h52v4h-52Z"/>
<path fill="#FFF1DC" d="M431 366v-32q18 14 22 32ZM426 366v-24q-12 12-14 24ZM408 369h50q-6 10-14 10h-22q-10 0-14-10Z"/>
<path fill="#4A1A38" d="M0 378C120 364 200 388 320 390S560 392 660 388S880 372 1000 356V488H0Z"/><path fill="#3B1730" d="M0 396C140 384 260 398 400 398S720 404 1000 372V488H0Z"/>
${palma(890, 214, .95, 220, -34)}${palma(672, 318, .42, 210, 22)}`);

/* ---- Ziemeļblāzma ---- */
const egle = (x, y, h, f, sn) => { const w = h * .42; let d = '', s = ''; for (let i = 0; i < 4; i++) { const t = y - h + i * h * .2, b = t + h * .36, q = w * (.34 + i * .22); d += `M${x} ${t}Q${x + q * .4} ${b - h * .08} ${x + q} ${b}Q${x} ${b - h * .05} ${x - q} ${b}Q${x - q * .4} ${b - h * .08} ${x} ${t}Z`; s += `M${x} ${t}Q${x - q * .4} ${b - h * .08} ${x - q} ${b}Q${x - q * .5} ${b - h * .09} ${x - q * .1} ${b - h * .13}Z`; } return `<path fill="#3A2A2C" d="M${x - h * .03} ${y - h * .1}h${h * .06}v${h * .12}h${-h * .06}z"/><path fill="${f}" d="${d}"/><path fill="${sn}" d="${s}"/>`; };
const zv = Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 377) % 1000}" cy="${(i * 149) % 290}" r="${[1.2, 1.8, 2.5][i % 3]}"/>`).join('');
const BLAZMA = svg(`<defs>${grad('b1', '#0B1730', '#14385A', '#2B6A78')}<linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C5BC4" stop-opacity="0"/><stop offset=".45" stop-color="#4C9FA8" stop-opacity=".5"/><stop offset="1" stop-color="#69E3A6" stop-opacity=".85"/></linearGradient></defs>
<path fill="url(#b1)" d="M0 0H1000V488H0Z"/><g fill="#EAF4F5" opacity=".7">${zv}</g>
<path fill="url(#b2)" d="M-10 60C90 20 150 90 260 70S430 -10 560 40S800 110 1010 20V190C860 270 760 250 640 210S450 200 340 250S120 270 -10 210Z" opacity=".55"/>
<path fill="url(#b2)" d="M-10 90C120 -10 380 100 500 60S720 -20 1010 60V280C880 300 800 320 700 286S540 236 420 296S120 310 -10 236Z" opacity=".6"/>
<path fill="#234E66" d="M0 346L70 318L130 336L210 296L268 326L330 306L420 344L520 300L590 332L680 288L760 330L850 300L930 326L1000 304V420H0Z"/><path fill="#D7E8EC" opacity=".75" d="M210 296L236 310L220 312L208 306L190 306ZM520 300L546 312L528 314L516 309L502 308ZM680 288L708 304L690 306L676 299L656 301Z"/>
<g transform="translate(0 -20)"><path fill="#7FA6B8" d="M0 380C160 348 300 384 460 372S800 350 1000 374V488H0Z"/>
${egle(438, 392, 62, '#1C4350', '#B9D3DC')}${egle(474, 394, 84, '#17394A', '#C6DCE3')}${egle(640, 396, 104, '#17394A', '#C6DCE3')}${egle(674, 398, 74, '#1C4350', '#B9D3DC')}${egle(800, 400, 120, '#17394A', '#C6DCE3')}${egle(880, 402, 90, '#1C4350', '#B9D3DC')}
<path fill="#5A3328" d="M530 356H602V396H530Z"/><path fill="#43251F" d="M584 356H602V396H584Z"/><path fill="#EDF5F6" d="M518 360L566 324L614 360L606 364L566 336L526 364Z"/><path fill="#6E4030" d="M530 361L566 336L602 361Z"/><path fill="#FFD27A" d="M541 366h16v14h-16ZM568 366h12v30h-12Z"/><path fill="#EDF5F6" d="M584 322h9v18h-9Z"/>
<path fill="#1B3B58" d="M0 402C180 380 320 404 500 398S820 384 1000 400V510H0Z"/><path fill="#DCEBEF" d="M0 402C180 380 320 404 500 398S820 384 1000 400V405C820 390 680 398 500 404S180 387 0 409Z"/><path fill="#14304B" d="M0 440C200 420 420 446 640 436S900 430 1000 440V510H0Z"/></g>`);

/* ---- Piekraste ---- */
const maja = (x, y, w, h, j, l) => `<path fill="#FFFDF6" d="M${x} ${y}h${w}v${h}h${-w}z"/><path fill="#E3D3BB" d="M${x + w * .68} ${y}h${w * .32}v${h}h${-w * .32}z"/>` + (j ? `<path fill="#C85F35" d="M${x - 4} ${y + 1}L${x + 5} ${y - 13}H${x + w - 5}L${x + w + 4} ${y + 1}Z"/>` : '') + (l || [[.16, .22], [.42, .22]]).map(([a, b]) => `<path fill="#2E7C93" d="M${x + w * a} ${y + h * b}h7v11h-7z"/>`).join('');
const PIEKRASTE = svg(`<defs>${grad('c1', '#A9DBE2', '#E3EFE2', '#FBE6C4')}${grad('c2', '#3FA3AE', '#0F6476')}</defs>
<path fill="url(#c1)" d="M0 0H1000V340H0Z"/><circle cx="455" cy="296" r="27" fill="#FFF7DC"/>
<path fill="#fff" opacity=".85" d="M330 196q6-15 22-12q10-17 29-7q18-3 20 13q15 0 15 9H318q0-5 12-3Z"/>
<path fill="#A9C6C9" d="M0 338C60 316 110 322 160 304S250 310 300 322S390 332 420 338Z"/>
<path fill="url(#c2)" d="M0 334H1000V488H0Z"/><path fill="#BCE6E2" opacity=".7" d="M60 348h90v3H60ZM210 356h70v3h-70ZM392 344h110v3H392ZM430 356h60v3h-60ZM330 370h90v3h-90ZM110 372h60v3h-60Z"/>
<path fill="#FFFDF6" d="M262 352V316q20 14 25 36ZM257 352v-28q-14 14-16 28Z"/><path fill="#B8432A" d="M236 355h58q-7 12-17 12h-26q-11 0-15-12Z"/>
<g transform="translate(-62 0)"><path fill="#C79A6B" d="M500 392C520 352 550 340 580 318S660 268 720 262S900 236 1080 230V400Z"/><path fill="#A87A50" d="M500 392C530 372 570 372 610 362S720 350 800 340S940 330 1080 330V420H480Z"/>
${maja(604, 292, 40, 40, 1)}${maja(650, 268, 36, 44, 1)}${maja(560, 326, 40, 36, 1)}${maja(620, 326, 46, 34, 0)}${maja(700, 246, 44, 60, 1)}${maja(674, 312, 48, 40, 1)}${maja(760, 238, 40, 50, 1)}${maja(740, 300, 46, 42, 0)}${maja(830, 226, 46, 60, 1)}${maja(890, 250, 50, 50, 1)}
<path fill="#4F7A54" d="M548 362q-8-34 0-50q9 18 3 50ZM694 312q-9-36 0-54q10 20 3 54ZM612 362q12-14 26 0ZM724 352q14-16 30 0Z"/></g>
<path fill="#0D5667" d="M0 392C100 384 160 398 260 392S460 384 560 392S820 398 1000 388V488H0Z"/><path fill="#EAF7F3" d="M480 388C500 380 540 388 570 384S700 390 760 384S920 386 1000 380V388C900 392 840 394 760 392S560 396 480 388Z"/>`);

/* ---- Pļava ---- */
const pipene = (x, y, r, k) => `<path d="M${x} ${y}Q${x + 5} ${(y + k) / 2} ${x - 2} ${k}" fill="none" stroke="#3F7547" stroke-width="3"/><g transform="translate(${x} ${y})"><g fill="#FFFEF6">${Array.from({ length: 11 }, (_, i) => `<ellipse cy="${-r * .64}" rx="${r * .19}" ry="${r * .4}" transform="rotate(${i * 32.7})"/>`).join('')}</g><circle r="${r * .3}" fill="#F0AE27"/></g>`;
const magone = (x, y, r, k) => `<path d="M${x} ${y}Q${x - 6} ${(y + k) / 2} ${x + 2} ${k}" fill="none" stroke="#3F7547" stroke-width="3"/><path fill="#B92C22" d="M${x - r} ${y - r * .5}Q${x - r * .5} ${y - r * 1.1} ${x} ${y - r * .7}Q${x + r * .6} ${y - r * 1.1} ${x + r} ${y - r * .5}Q${x + r * .9} ${y + r * .7} ${x} ${y + r * .7}Q${x - r * .9} ${y + r * .7} ${x - r} ${y - r * .5}Z"/><path fill="#DE4B35" d="M${x - r * .8} ${y - r * .3}Q${x} ${y - r * .8} ${x + r * .8} ${y - r * .3}Q${x + r * .5} ${y + r * .6} ${x} ${y + r * .6}Q${x - r * .5} ${y + r * .6} ${x - r * .8} ${y - r * .3}Z"/><circle cx="${x}" cy="${y}" r="${r * .2}" fill="#2B1B1B"/>`;
const rudz = (x, y, r, k) => `<path d="M${x} ${y}Q${x + 4} ${(y + k) / 2} ${x} ${k}" fill="none" stroke="#3F7547" stroke-width="3"/><g transform="translate(${x} ${y})" fill="#3D62B5">${[-75, -45, -15, 15, 45, 75].map(a => `<path transform="rotate(${a})" d="M0 0L${-r * .24} ${-r}L0 ${-r * .82}L${r * .24} ${-r}Z"/>`).join('')}<path fill="#2B4080" d="M${-r * .22} -2h${r * .44}l${-r * .06} ${r * .5}h${-r * .32}z"/></g>`;
const zale = Array.from({ length: 84 }, (_, i) => { const x = i * 12, h = 16 + (i * 37) % 30; return `M${x} 408Q${x + 2} ${408 - h * .6} ${x + ((i % 5) - 2) * 4} ${402 - h}Q${x + 7} ${408 - h * .5} ${x + 8} 408Z`; }).join('');
const berzs = (x, w, y) => `<path fill="#FBF8EE" d="M${x} ${y}h${w}v${400 - y}h${-w}z"/><path fill="#DAD6C6" d="M${x + w * .68} ${y}h${w * .32}v${400 - y}h${-w * .32}z"/><path fill="#33312C" d="M${x} ${y + 34}h${w * .5}l-3 4h${-w * .5 + 3}zM${x + w * .45} ${y + 62}h${w * .55}v4h${-w * .4}zM${x} ${y + 92}h${w * .6}l-3 5h${-w * .6 + 3}z"/>`;
const PLAVA = svg(`<defs>${grad('d1', '#FCE7A6', '#FDF4D8')}${grad('d2', '#A8C67C', '#6C9E5C')}</defs>
<path fill="url(#d1)" d="M0 0H1000V488H0Z"/><circle cx="560" cy="262" r="46" fill="#FFF9E3"/><circle cx="560" cy="262" r="66" fill="#FFF9E3" opacity=".45"/>
<path fill="#C3D5AB" d="M0 322C120 290 230 304 340 314S620 288 760 296S920 282 1000 288V420H0Z"/>
<path fill="#8FB57A" d="M0 322q9-20 18-4q10-24 20-3q12-22 22-3q10-18 20-2q12-16 22 1q10-12 18 4L130 340H0Z"/>
<path fill="url(#d2)" d="M0 344C140 318 300 348 460 338S780 312 1000 334V488H0Z"/>
${berzs(800, 22, 150)}${berzs(870, 28, 110)}<path fill="#7FAE5F" d="M720 176q0-46 44-50q14-46 60-34q32-38 70-12q50-18 64 26q48 4 42 50q-10 44-58 34q-30 30-66 8q-34 30-70 4q-44 22-86-26Z"/><path fill="#9DC476" d="M752 160q4-30 36-28q16-34 50-20q26-20 48 0q-36 6-48 32q-46-10-86 16Z"/>
<path fill="#3F7547" d="${zale}"/>
${pipene(470, 356, 21, 410)}${magone(510, 366, 18, 410)}${rudz(546, 360, 22, 410)}${pipene(586, 340, 27, 410)}${rudz(436, 374, 18, 410)}${magone(628, 352, 23, 410)}${pipene(664, 362, 20, 410)}${rudz(30, 372, 19, 410)}${pipene(66, 366, 18, 410)}${magone(104, 376, 14, 410)}${pipene(330, 374, 15, 410)}${magone(760, 356, 22, 410)}${pipene(820, 350, 24, 410)}${rudz(930, 354, 22, 410)}
<path fill="#234A33" d="M0 390C160 380 340 394 520 388S840 384 1000 390V488H0Z"/>`);

/* ---- Raksts: knit, 7-unit stitches ---- */
const RAKSTS = (() => {
  const c = 7, cols = 143, rows = 70, v = (x, y) => `M${x * c + .3} ${y * c}l3.2 2.8 3.2-2.8v4.4l-3.2 2.8-3.2-2.8z`;
  const m = (k, p) => ((k % p) + p) % p;
  const zvaigzne = (dx, dy, n) => { const a = Math.max(Math.abs(dx), Math.abs(dy)), b = Math.min(Math.abs(dx), Math.abs(dy)); return b >= 1 && b <= n && a >= b + 1 && a <= b + n - 1; };
  let g = '', z = '';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    let k = 0;
    if (x >= 99) { /* stub: one big star in the middle, diamonds round it */
      const dx = x - 121, dy = y - 38, px = Math.abs(m(dx, 28) - 14), py = Math.abs(m(dy, 28) - 14), r = px + py;
      if (zvaigzne(m(dx + 14, 28) - 14, m(dy + 14, 28) - 14, 6) || r === 4 || r <= 1) k = 1;
    } else if (y >= 40 && y <= 54) { /* main part: mitten band */
      const dy = y - 47, dx = m(x - 6, 18) - 9;
      if (Math.abs(dy) === 7) k = 2; else if (Math.abs(dy) === 6) k = 0;
      else if (zvaigzne(dx, dy, 3)) k = 1; else { const r = Math.abs(m(x + 3, 18) - 9) + Math.abs(dy); if (r === 0 || r === 2) k = 2; }
    } else if (y < 2) k = (x + y) % 4 === 0 ? 1 : 0;
    if (k === 1) g += v(x, y); else if (k === 2) z += v(x, y);
  }
  return svg(`<defs><pattern id="r1" width="${c}" height="${c}" patternUnits="userSpaceOnUse"><path fill="#8A1822" d="M0 0h${c}v${c}h${-c}z"/><path fill="#A02029" d="${v(0, 0)}${v(0, -1)}"/></pattern></defs><path fill="url(#r1)" d="M0 0H1000V490H0Z"/><path fill="#FBF0DB" d="${g}"/><path fill="#F2BE68" d="${z}"/>`);
})();

/* ---- Fjords ---- */
/* red wooden house on stilts: x, y = left end of the floor, w = width, h = wall height */
const rorbu = (x, y, w, h, f = '#B5382C', e = '#8E2822') => { const g = w * .56, j = h * .62; let st = '';
  for (let i = 0; i <= 4; i++) st += `M${x + 2 + i * (w - 7) / 4} ${y}h3.5v20h-3.5z`;
  return `<path fill="#4A3A36" d="${st}"/><path fill="${e}" d="M${x + g} ${y - h}H${x + w}V${y}H${x + g}Z"/><path fill="${f}" d="M${x} ${y}V${y - h}L${x + g / 2} ${y - h - j}L${x + g} ${y - h}V${y}Z"/>
<path fill="#4B5963" d="M${x + g / 2} ${y - h - j - 3}H${x + w - g / 2 + 5}L${x + w + 4} ${y - h + 2}H${x + g + 3}Z"/><path fill="#F7FAFA" d="M${x + g / 2} ${y - h - j - 3}H${x + w - g / 2 + 5}L${x + w - g / 2 + 9} ${y - h - j + 3}H${x + g / 2 + 5}Z"/>
<path fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linejoin="round" d="M${x - 3} ${y - h + 2}L${x + g / 2} ${y - h - j}L${x + g + 3} ${y - h + 2}"/>
<path fill="#FFFDF8" d="M${x + g / 2 - 7} ${y - h * .82}h14v15h-14zM${x + g + (w - g) / 2 - 6} ${y - h * .78}h12v14h-12z"/><path fill="#2D4C5E" d="M${x + g / 2 - 5} ${y - h * .82 + 2}h4v11h-4zM${x + g / 2 + 1} ${y - h * .82 + 2}h4v11h-4zM${x + g + (w - g) / 2 - 4} ${y - h * .78 + 2}h8v10h-8z"/><path fill="#6B4A3A" d="M${x - 4} ${y - 2}h${w + 8}v5h${-w - 8}z"/>`; };
const FJORDS = svg(`<defs>${grad('f1', '#BFD9E6', '#E3ECEC', '#F8E6D6')}${grad('f2', '#8FB4C4', '#2F6178')}</defs>
<path fill="url(#f1)" d="M0 0H1000V350H0Z"/>
<path fill="#C3D3DC" d="M0 300L60 284L120 300L190 278L262 306L330 286L392 310L470 262L520 226L560 206Q572 200 582 212L640 262L700 220L760 190L830 246L900 214L1000 270V352H0Z"/>
<path fill="#F9FBFB" d="M470 262L520 226L560 206Q572 200 582 212L618 243L596 240L584 254L566 236L548 252L530 244L506 262L494 256ZM190 278L222 291L204 292L190 287L172 292L160 287ZM700 220L760 190L800 222L776 220L758 232L736 218L716 230Z"/>
<path fill="#8FAABA" d="M0 316Q40 300 84 312T170 318T262 332L330 346H0ZM430 350Q470 306 512 300Q548 274 590 262Q628 270 660 296T760 290T870 270T1000 300V352Z"/>
<path fill="#A9C0CB" d="M430 350Q470 306 512 300Q548 274 590 262Q572 290 548 306T506 350Z"/>
<path fill="#5E7F8C" d="M0 332Q50 320 96 330T190 344L220 350H0ZM610 352Q650 318 700 322T820 306T1000 322V352Z"/>
<path fill="url(#f2)" d="M0 344H1000V488H0Z"/>
<path fill="#D5E6EA" opacity=".75" d="M40 354h110v3H40ZM196 350h70v2.5h-70ZM300 362h100v3H300ZM120 370h80v3h-80ZM410 352h50v2.5h-50Z"/>
<path fill="#B5382C" opacity=".35" d="M440 378h70v3h-70ZM524 382h84v3h-84ZM452 385h44v2.5h-44ZM620 380h60v3h-60Z"/>
<path fill="#FFFDF8" d="M286 356V322q-22 14-27 34ZM291 356V330q14 10 17 26Z"/><path fill="#1F4256" d="M250 359h68q-8 12-19 12h-31q-12 0-18-12Z"/><path fill="#E9B44C" d="M286 316h13l-4 4 4 4h-13Z"/>
<path fill="#55696B" d="M590 372Q620 344 680 340T820 330T1000 334V396H580Z"/><path fill="#7C9484" d="M612 356Q650 342 700 340T820 330T1000 334V344Q800 340 700 350T612 356Z"/>
${rorbu(446, 364, 70, 25)}${rorbu(612, 352, 84, 32, '#E0A83F', '#B98326')}${rorbu(528, 366, 82, 32)}${rorbu(722, 350, 84, 34)}${rorbu(850, 348, 84, 34)}
<path fill="#1D4256" d="M0 392C120 384 220 397 360 391S620 385 740 391S920 395 1000 389V488H0Z"/><path fill="#17364A" d="M0 442C200 426 420 448 640 438S900 434 1000 442V488H0Z"/>`);

window.DK_MAKSLAS = {
  saulriets: { svg: SAULRIETS, josla: '0 322 1000 80' },
  raksts: { svg: RAKSTS, josla: '0 283 690 100', raksta: true },
  blazma: { svg: BLAZMA, josla: '0 322 1000 80' },
  piekraste: { svg: PIEKRASTE, josla: '0 312 1000 80' },
  plava: { svg: PLAVA, josla: '0 324 1000 80' },
  fjords: { svg: FJORDS, josla: '0 314 1000 80' }
};
}
