/* Empanadillo un pazudušās krāsas: stāsts + vārdu skenēšana. Staigā, runā ar varoņiem, noskenē pelēkās lietas,
   uzzini vārdu spāniski (audio + tulkojums), lieta atgūst krāsu.
   Skatuves: pasaule (ārā), casa, panaderia (telpas). Stāsta kārtība: SOLI. Sarunas: stasts.js.
   Viss tiek zīmēts mazā audeklā (1 pikselis = 1 pasaules pikselis) un palielināts veselu skaitli reižu.
   Progress: localStorage "speleStasts" { vardi, solis, karogi }. */
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var T = 16, KOL = 56, RIN = 36, PW = T * KOL, PH = T * RIN;
    var V = window.SPELE.vardi, ZONAS = window.SPELE.zonas, ZIM = window.ZIMEJUMI, EMPA = window.EMPANADILLO;
    var mierigi = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ST = window.SPELE.sarunas, VARONI = window.SPELE.varoni;
    var atrasti = [], skana = true, solisNr = 0, karogi = {};
    try {
        var sagl = JSON.parse(localStorage.getItem('speleStasts') || '{}');
        atrasti = (sagl.vardi || []).filter(function (id) { return V.some(function (v) { return v.id === id; }); });
        solisNr = Math.max(0, Math.min(17, sagl.solis | 0)); karogi = sagl.karogi || {};
        skana = localStorage.getItem('speleSkana') !== '0';
    } catch (e) { atrasti = []; solisNr = 0; karogi = {}; }
    function glabat() { try { localStorage.setItem('speleStasts', JSON.stringify({ vardi: atrasti, solis: solisNr, karogi: karogi })); localStorage.setItem('speleSkana', skana ? '1' : '0'); } catch (e) {} }
    function audekls(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

    // ================= Zeme =================
    function hash(x, y) { var n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
    function troksnis(x, y, s) {
        x /= s; y /= s;
        var i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j;
        a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
        return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
    }
    function krasts(x) { return 484 + 9 * Math.sin(x / 70) + 5 * Math.sin(x / 23); }
    function smiltis(x) { return 384 + 10 * Math.sin(x / 55 + 1); }
    var TAKAS = [
        [[448, 240], [300, 250], [190, 232], [110, 244], [60, 290]], [[448, 240], [610, 252], [820, 252]],
        [[448, 260], [462, 340], [440, 430]], [[150, 150], [448, 152], [830, 152]], [[640, 250], [628, 340], [624, 450]], [[448, 152], [448, 240]]
    ];
    function lidzTakai(x, y) {
        var m = 1e9;
        TAKAS.forEach(function (t) {
            for (var i = 1; i < t.length; i++) {
                var ax = t[i - 1][0], ay = t[i - 1][1], dx = t[i][0] - ax, dy = t[i][1] - ay;
                var k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
                m = Math.min(m, Math.hypot(x - ax - dx * k, y - ay - dy * k));
            }
        });
        return m;
    }
    function elipse(x, y, cx, cy, rx, ry) { return Math.hypot((x - cx) / rx, (y - cy) / ry); }
    var LAIPA = { x: 608, y: 448, w: 32, h: 100 };
    function uzLaipas(x, y) { return x >= LAIPA.x && x < LAIPA.x + LAIPA.w && y >= LAIPA.y && y < LAIPA.y + LAIPA.h; }
    var DZILE = [43, 129, 151];

    function zeme() {
        var c = audekls(PW, PH), g = c.getContext('2d'), im = g.createImageData(PW, PH), d = im.data;
        function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
        var P = {};
        ('zale:#93BF5F zale2:#86B355 zale3:#A3CB6C zaleT:#6F9C45 taka:#E8CC9A taka2:#DDBC86 takaM:#C49A63 brug:#F0D3A6 brug2:#E7C494 brugL:#D0A371 ' +
            'smi:#F4DFAE smi2:#EBD29A smiM:#DDBE82 slap:#D8B87C puta:#F3FBF4 seklas:#7FD0CC ud:#4FB0BC').split(' ').forEach(function (p) { p = p.split(':'); P[p[0]] = hex(p[1]); });
        P.dzile = DZILE;
        for (var y = 0; y < PH; y++) for (var x = 0; x < PW; x++) {
            var n = troksnis(x, y, 9), h = hash(x, y), kr = krasts(x), sm = smiltis(x) + (n - .5) * 12, k, sah = (x + y) % 2;
            if (y > kr) {
                var dz = y - kr + (n - .5) * 8;
                k = y - kr < 3 ? P.puta : dz < 20 ? P.seklas : dz < 24 ? (sah ? P.seklas : P.ud) : dz < 52 ? P.ud : dz < 57 ? (sah ? P.ud : P.dzile) : P.dzile;
            } else if (y > kr - 7) k = P.slap;
            else if (y > sm) k = y < sm + 2 ? P.smiM : h > .985 ? P.smiM : troksnis(x, y * 3, 14) > .62 ? P.smi2 : P.smi;
            else {
                var b = Math.min(elipse(x, y, 448, 238, 132, 84), elipse(x, y, 724, 252, 128, 82)) + (n - .5) * .03;
                var t = lidzTakai(x, y) + (n - .5) * 5;
                if (b < 1) {
                    var ry = Math.floor(y / 8), rx = Math.floor((x + (ry % 2 ? 8 : 0)) / 16);
                    k = b > .975 ? P.brugL : (y % 8 === 0 || (x + (ry % 2 ? 8 : 0)) % 16 === 0) ? P.brugL : hash(rx, ry) > .6 ? P.brug2 : P.brug;
                } else if (t < 11) k = t > 9.6 ? P.takaM : h > .97 ? P.takaM : troksnis(x, y, 6) > .6 ? P.taka2 : P.taka;
                else {
                    var tz = troksnis(x, y, 26);
                    k = tz > .62 ? P.zale3 : tz > .58 ? (sah ? P.zale3 : P.zale) : tz < .34 ? P.zale2 : tz < .38 ? (sah ? P.zale2 : P.zale) : P.zale;
                }
            }
            var i = (y * PW + x) * 4;
            d[i] = k[0]; d[i + 1] = k[1]; d[i + 2] = k[2]; d[i + 3] = 255;
        }
        g.putImageData(im, 0, 0);
        // zāles kušķi, puķītes, gliemežvāki
        for (var q = 0; q < 900; q++) {
            var gx = Math.floor(hash(q, 7) * PW), gy = Math.floor(hash(q, 13) * 470), v = hash(q, 29);
            if (lidzTakai(gx, gy) < 16 || elipse(gx, gy, 448, 238, 138, 90) < 1 || elipse(gx, gy, 724, 252, 134, 88) < 1) continue;
            if (gy > smiltis(gx) + 12) { if (v > .82 && gy < krasts(gx) - 12) { g.fillStyle = v > .91 ? '#F0A79A' : '#FFFDF8'; g.fillRect(gx, gy, 3, 2); g.fillStyle = '#C98F6A'; g.fillRect(gx, gy + 2, 3, 1); } continue; }
            if (gy > smiltis(gx) - 12) continue;
            if (v < .75) { g.fillStyle = '#6F9C45'; g.fillRect(gx, gy, 1, 3); g.fillRect(gx + 2, gy - 1, 1, 4); g.fillRect(gx + 4, gy + 1, 1, 2); }
            else { g.fillStyle = ['#FFF3DC', '#F7D35F', '#F0A0B4'][q % 3]; g.fillRect(gx - 1, gy, 3, 1); g.fillRect(gx, gy - 1, 1, 3); g.fillStyle = '#E08A2A'; g.fillRect(gx, gy, 1, 1); }
        }
        // laipa
        for (var ly = 0; ly < LAIPA.h; ly++) { g.fillStyle = ly % 6 === 5 ? '#7A4A26' : hash(Math.floor(ly / 6), 3) > .5 ? '#C98F4E' : '#BC8042'; g.fillRect(LAIPA.x, LAIPA.y + ly, LAIPA.w, 1); }
        g.fillStyle = '#4A2810'; g.fillRect(LAIPA.x - 1, LAIPA.y, 1, LAIPA.h + 4); g.fillRect(LAIPA.x + LAIPA.w, LAIPA.y, 1, LAIPA.h + 4); g.fillRect(LAIPA.x, LAIPA.y + LAIPA.h, LAIPA.w, 4);
        return c;
    }

    // Telpa: siena (4 flīzes augsta) + dēļu grīda
    var SIENA = 64;
    function telpa(siena, svitra, gr1, gr2) {
        var c = audekls(PW, PH), g = c.getContext('2d'), x, y;
        g.fillStyle = siena; g.fillRect(0, 0, PW, SIENA);
        g.fillStyle = svitra; for (x = 4; x < PW; x += 12) g.fillRect(x, 0, 4, SIENA);
        g.fillStyle = '#A8652A'; g.fillRect(0, SIENA - 6, PW, 6); g.fillStyle = '#D9A86C'; g.fillRect(0, SIENA - 6, PW, 2); g.fillStyle = '#4A2810'; g.fillRect(0, SIENA - 1, PW, 1);
        for (y = SIENA; y < PH; y += 8) {
            for (x = -32; x < PW; x += 32) {
                var nx = x + (y / 8 % 3) * 11;
                g.fillStyle = hash(x, y) > .5 ? gr1 : gr2; g.fillRect(nx, y, 32, 8);
                g.fillStyle = 'rgba(74,40,16,.28)'; g.fillRect(nx, y, 1, 8);
            }
            g.fillStyle = 'rgba(74,40,16,.28)'; g.fillRect(0, y + 7, PW, 1);
        }
        g.fillStyle = 'rgba(74,40,16,.18)'; g.fillRect(0, SIENA, PW, 3);
        g.fillStyle = '#4A2810'; g.fillRect(0, 0, 3, PH); g.fillRect(PW - 3, 0, 3, PH); g.fillRect(0, PH - 4, PW, 4);
        return c;
    }
    function paklajs(g, cx, cy, rx, ry, a, b) {
        for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(1 - y * y / (ry * ry + 1))); g.fillStyle = a; g.fillRect(cx - w, cy + y, w * 2, 1); if (Math.abs(y) < ry - 3) { w -= 5; g.fillStyle = b; g.fillRect(cx - w, cy + y, w * 2, 1); } if (Math.abs(y) < ry - 6) { w -= 4; g.fillStyle = a; g.fillRect(cx - w, cy + y, w * 2, 1); } }
    }

    // ================= Priekšmeti =================
    var lietas = [], aizn = new Uint8Array(KOL * RIN), lamas = [], meklejamas = [], SK = {}, sk = '';
    function aizliegt(x, y, p) {
        for (var j = 0; j < RIN; j++) for (var i = 0; i < KOL; i++) {
            var cx = i * T + 8, cy = j * T + 8;
            if (Math.abs(cx - x) < p[0] / 2 + 6 && cy > y - p[1] - 7 && cy < y + 5) aizn[j * KOL + i] = 1;
        }
    }
    function vide(z, x, y, p, k) { var l = { b: [ZIM.audekls(ZIM.zimet[z](k || 0))], x: x, y: y }; lietas.push(l); if (p) aizliegt(x, y, p); return l; }
    function izmerit(l) { l.w = l.b[0].width; l.h = l.b[0].height; l.liela = l.w * l.h; l.uz = l.uz || 0; l.z = l.z || 0; return l; }
    // lieta, kurai var uzklikšķināt, bet kas nav vārds: durvis, kaste, varoņi
    function darbiba(o) { izmerit(o); lietas.push(o); return o; }
    function varonis(id, x, y, o) {
        var c = audekls(38, 40), g = c.getContext('2d');
        rindas(g, ['OFFFFFO', '.OOOOO.'], 8, 25 - NY); rindas(g, ['OFFFFFO', '.OOOOO.'], 16, 25 - NY);
        rindas(g, ROKA, 28, 19 - NY);
        KAILS.forEach(function (r) { if (/roka|soma|siksna|acis/.test(r.k) || r.y >= 17) return; g.fillStyle = r.c; g.fillRect(3 + r.x, 18 + r.y, r.w, 1); });
        var c2 = audekls(38, 40), g2 = c2.getContext('2d');
        g2.drawImage(c, 0, 0);
        rindas(g, ACIS.leja, 8, 15 - NY + 10); rindas(g2, ACIS.ciet, 8, 15 - NY + 10);
        var p = ZIM.audekls(ZIM.zimet['aks_' + id]()); g.drawImage(p, 0, 0); g2.drawImage(p, 0, 0);
        var l = { b: [c, c2], x: x, y: y, varonis: id, p: [26, 8], darbs: function () { runatAr(id); } };
        for (var k in o || {}) l[k] = o[k];
        return darbiba(l);
    }

    // ================= Empanadillo (zīmējums) =================
    var hat = EMPA.cepure === 'santa' && !document.documentElement.classList.contains('ziemassvetki') ? null : EMPA.cepure;
    var NX = 3, NY = 10; // sprite (0,0) audeklā
    function slani(poza, kails) {
        var div = document.createElement('div'), r = [];
        div.innerHTML = EMPA.svg(poza, { mazais: true, hat: kails ? null : hat, shadow: false });
        [].forEach.call(div.querySelector('.empa-figura').children, function (el) {
            var m = el.tagName === 'g' ? [].slice.call(el.children) : [el];
            m.forEach(function (q) { r.push({ k: el.tagName === 'g' ? el.getAttribute('class') : '', x: +q.getAttribute('x'), y: +q.getAttribute('y'), w: +q.getAttribute('width'), c: q.getAttribute('fill') }); });
        });
        return r;
    }
    var PRIEKSA = slani('vicina'), MUGURA = slani('mugura'), KAILS = slani('vicina', true);
    function rindas(g, m, ox, oy) { m.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] !== '.') { g.fillStyle = EMPA.KRASAS[r[x]]; g.fillRect(NX + ox + x, NY + oy + y, 1, 1); } }); }
    var ACIS = {
        leja: ['.WW........WW.', 'WKKW......WKKW', 'WHKW......WHKW', 'WKKW......WKKW', '.WW........WW.'],
        labi: ['.WW........WW.', 'WWKK......WWKK', 'WWHK......WWHK', 'WWKK......WWKK', '.WW........WW.'],
        kreisi: ['.WW........WW.', 'KKWW......KKWW', 'HKWW......HKWW', 'KKWW......KKWW', '.WW........WW.'],
        ciet: ['..............', '..............', 'OOOO......OOOO', '..............', '..............']
    };
    var ROKA = ['.OO', 'OMMO', 'OLMO', '.OO.'], SKENERIS = ['.OOOOO', 'OZZWZO', 'OZWZZO', '.OOOOO', '..OAO.', '..OOO.'];
    var kesS = {};
    function sprits(virz, solis, acis, sken) {
        var id = [virz, solis, acis, sken].join();
        if (kesS[id]) return kesS[id];
        var c = audekls(38, 32), g = c.getContext('2d'), aug = virz === 'augsa', lec = solis ? -1 : 0;
        function kaja(x, pacelta, plata) { rindas(g, plata ? (pacelta ? ['OOOOO'] : ['OFFFFFO', '.OOOOO.']) : (pacelta ? ['OOO'] : ['OFO', 'OFO', 'OOO']), x, plata ? 17 : 16); }
        kaja(aug ? 7 : 8 + (solis === 1 ? 1 : 0), solis === 1, !aug); kaja(aug ? 20 : 16 + (solis === 2 ? 1 : 0), solis === 2, !aug);
        g.save(); g.translate(0, lec);
        if (!aug && virz !== 'kreisi') rindas(g, ROKA, 28, 11);
        (aug ? MUGURA : PRIEKSA).forEach(function (r) {
            if (/roka/.test(r.k) || (!aug && r.k === 'empa-acis') || (!r.k && r.y >= (aug ? 16 : 17))) return;
            g.fillStyle = r.c; g.fillRect(NX + r.x, NY + r.y, r.w, 1);
        });
        if (!aug) rindas(g, ACIS[acis ? 'ciet' : virz], 8, 7);
        if (sken && !aug) rindas(g, SKENERIS, virz === 'kreisi' ? -3 : 28, 9);
        g.restore();
        return kesS[id] = c;
    }

    // ================= Skatuves =================
    function saglabatSkatuvi(id, fons, tumss) {
        V.filter(function (v) { return (v.zona === 'casa' || v.zona === 'panaderia' ? v.zona : 'pasaule') === id; }).forEach(function (v) {
            var kadri = [0, 1, 2].map(function (k) { return ZIM.zimet[v.id](k); });
            var l = { v: v, x: v.x, y: v.y, uz: v.uz, z: v.z, p: v.p, sn: v.sn, b: kadri.map(function (k) { return ZIM.audekls(k); }), pel: ZIM.audekls(kadri[0], true), sk: -1 };
            if (v.no) l.ja = function () { return solisNr >= v.no; };
            lietas.push(izmerit(l)); v.lieta = l; l.skatuve = id;
        });
        SK[id] = { KOL: KOL, RIN: RIN, fons: fons, aizn: aizn, visas: lietas, tumss: tumss };
        lietas.forEach(function (l) { l.skatuve = id; });
        lietas = [];
    }
    function sakt(kol, rin) { KOL = kol; RIN = rin; PW = T * KOL; PH = T * RIN; aizn = new Uint8Array(KOL * RIN); lietas = []; }
    // redzamās lietas un šķēršļi atkarīgi no stāsta soļa
    function atjaunotSkatuvi() {
        var s = SK[sk]; KOL = s.KOL; RIN = s.RIN; PW = T * KOL; PH = T * RIN; fons = s.fons;
        aizn = s.aizn.slice();
        var r = s.visas.filter(function (l) { return !l.ja || l.ja(); });
        r.forEach(function (l) { if (l.p) aizliegt(l.x, l.y, l.p); });
        lamas = r.filter(function (l) { return l.plakans; }); lietas = r.filter(function (l) { return !l.plakans; });
        meklejamas = lietas.filter(function (l) { return l.v || l.darbs; });
    }
    function uzSkatuvi(id, x, y, virz) {
        sk = id; atjaunotSkatuvi();
        es.x = x; es.y = y; es.virz = virz || 'leja'; es.cels = null; es.merkis = null; punkts = null; prieks = null; kam.ok = false; zona(true);
    }
    var pareja = null; // satumst, nomaina skatuvi, izgaismojas
    function iet(id, x, y, virz, pec) { es.cels = null; es.merkis = null; pareja = { t: 0, d: function () { uzSkatuvi(id, x, y, virz); if (pec) pec(); } }; }
    function uzPasauli(no) { iet('pasaule', no === 'casa' ? 448 : 560, 152, 'leja', stasts); }

    // --- ārā ---
    vide('maja2', 336, 136, [72, 30]); vide('maja4', 680, 132, [72, 30]); vide('maja2', 800, 136, [72, 30]);
    darbiba({ b: [ZIM.audekls(ZIM.zimet.panaderia())], x: 560, y: 136, p: [72, 30], darbs: function () { iet('panaderia', 88, 104, 'leja', stasts); } }).id = 'uz-panaderia';
    [[648, 200], [724, 200], [800, 200], [684, 312], [756, 312], [828, 312]].forEach(function (s, i) { vide('stends', s[0], s[1], [54, 18], i); });
    [[24, 90], [60, 70], [104, 84], [150, 66], [196, 86], [240, 72], [280, 90], [20, 150], [26, 220], [18, 352], [60, 366], [300, 370], [862, 90], [874, 200], [872, 280], [864, 372],
        [500, 78], [390, 76], [620, 74], [742, 72], [300, 196], [560, 370], [530, 352]].forEach(function (k, i) { vide(i % 3 ? 'koks2' : 'arbol', k[0], k[1], [14, 10]); });
    [[290, 134], [390, 138], [508, 138], [614, 138], [742, 138], [212, 366], [600, 200], [588, 316], [340, 336], [848, 236], [30, 270], [700, 376], [790, 372]].forEach(function (k) { vide('krums', k[0], k[1], [22, 8]); });
    [[56, 206], [90, 206], [124, 206], [158, 206], [56, 134], [90, 134], [124, 134]].forEach(function (k) { vide('zogs', k[0], k[1], [34, 5]); });
    [[372, 176], [338, 312], [610, 296], [604, 446]].forEach(function (k) { vide('laterna', k[0], k[1], [6, 6]); });
    [[412, 146], [484, 146], [580, 260], [332, 262]].forEach(function (k) { vide('pods', k[0], k[1], [12, 8]); });
    [[44, 326], [58, 340], [104, 338], [116, 324], [100, 350]].forEach(function (k) { vide('saulespuke', k[0], k[1]); });
    vide('palmera', 40, 440, [10, 8]); vide('palmera', 428, 478, [10, 8]); vide('palmera', 800, 444, [10, 8]); vide('palmera', 860, 470, [10, 8]);
    vide('toalla', 740, 470).plakans = true;
    var galds = vide('mesa', 464, 306); galds.p = [42, 14]; galds.ja = function () { return solisNr >= 15; };
    function svetki() { return solisNr >= 15; } function nav() { return solisNr < 15; }
    varonis('rosa', 392, 248); varonis('lola', 690, 234, { ja: nav }); varonis('capitan', 658, 462, { ja: nav });
    varonis('paco', 506, 266, { ja: svetki }); varonis('lola', 540, 254, { ja: svetki }); varonis('capitan', 476, 350, { ja: svetki });
    varonis('abuela', 414, 304, { ja: function () { return solisNr >= 15; } });
    for (var j = 0; j < RIN; j++) for (var i = 0; i < KOL; i++) {
        var cx = i * T + 8, cy = j * T + 8;
        if (cy > krasts(cx) - 2 && !uzLaipas(cx, cy) || cy < 104 || cx < 16 || cx > PW - 16) aizn[j * KOL + i] = 1;
    }
    saglabatSkatuvi('pasaule', zeme(), 'rgb(' + DZILE + ')');

    // --- telpas ---
    function malas() { for (var j = 0; j < RIN; j++) for (var i = 0; i < KOL; i++) if (j < 4 || i < 1 || i >= KOL - 1 || j >= RIN - 1) aizn[j * KOL + i] = 1; }
    sakt(18, 13); malas();
    var tel = telpa('#F3D9B4', '#EBCB9E', '#CF9458', '#C4874B'); paklajs(tel.getContext('2d'), 136, 166, 56, 24, '#A8402C', '#F2C46A');
    ['0', '1'].forEach(function (v) {
        darbiba({ b: [ZIM.audekls(ZIM.zimet.caja(+v))], x: 226, y: 146, p: [24, 10], id: 'kaste', ja: function () { return (solisNr > 0) === (v === '1'); },
            darbs: function () { if (solisNr) raditDomu('Kaste ir tukša. Skeneris jau ir pie tevis.'); else sarunat(ST.kaste, function () { uzSoli(1); }); } });
    });
    saglabatSkatuvi('casa', tel, '#2A1A10');
    sakt(18, 13); malas();
    tel = telpa('#CFE3D4', '#C0D8C7', '#E3BC86', '#D9AF76');
    vide('lete', 190, 130, [178, 40]); aizliegt(190, 100, [178, 30]);
    darbiba({ b: [ZIM.audekls(ZIM.zimet.puerta())], x: 80, y: 65, id: 'iziet', darbs: function () { uzPasauli('panaderia'); } });
    varonis('paco', 204, 92, { ja: nav, r: 66, p: null, sn: [120, 8] });
    vide('planta', 268, 186, [14, 8]);
    saglabatSkatuvi('panaderia', tel, '#2A1A10');

    function brivs(x, y) { var i = Math.floor(x / T), j = Math.floor(y / T); return i >= 0 && j >= 0 && i < KOL && j < RIN && !aizn[j * KOL + i]; }
    function kaste(x, y) { return brivs(x - 5, y - 3) && brivs(x + 5, y - 3) && brivs(x - 5, y + 2) && brivs(x + 5, y + 2); }
    // attālums no pēdām līdz lietas pamatnei
    function attalums(l, x, y) {
        var p = l.sn || l.p || [16, 6];
        return Math.hypot(Math.max(0, Math.abs(x - l.x) - p[0] / 2), Math.max(0, y - l.y, l.y - p[1] - y));
    }
    var SNIEDZ = 34;
    function sniedz(l) { return l.r || SNIEDZ; }

    var es = { x: 136, y: 170, virz: 'leja', solis: 0, gaj: 0, cels: null, merkis: null, sken: null };

    // Ceļš: BFS pa flīzēm; mērķis = kāda no derīgajām flīzēm ar mazāko cenu
    function celsUz(cena) {
        var s = Math.floor(es.y / T) * KOL + Math.floor(es.x / T), att = new Int32Array(KOL * RIN).fill(-1), no = new Int32Array(KOL * RIN), r = [s], lab = -1, labC = 1e9;
        att[s] = 0;
        for (var q = 0; q < r.length; q++) {
            var n = r[q], i = n % KOL, j = (n - i) / KOL, c = cena(i * T + 8, j * T + 8, att[n]);
            if (c < labC) { labC = c; lab = n; }
            for (var k = 0; k < 8; k++) {
                var dx = [1, -1, 0, 0, 1, 1, -1, -1][k], dy = [0, 0, 1, -1, 1, -1, 1, -1][k], a = i + dx, b = j + dy, m = b * KOL + a;
                if (a < 0 || b < 0 || a >= KOL || b >= RIN || aizn[m] || att[m] >= 0) continue;
                if (dx && dy && (aizn[j * KOL + a] || aizn[b * KOL + i])) continue;
                att[m] = att[n] + 1; no[m] = n; r.push(m);
            }
        }
        if (lab < 0) return null;
        var cels = [];
        for (; lab !== s; lab = no[lab]) cels.unshift([lab % KOL * T + 8, Math.floor(lab / KOL) * T + 8]);
        return cels;
    }
    function uzLietu(l) {
        aizvertKarti();
        if (es.sken || pareja) return;
        es.merkis = l;
        es.cels = celsUz(function (x, y, a) {
            if (attalums(l, x, y) > sniedz(l) - 4) return 1e9;
            // nestāvi priekšā vai aizmugurē lietai, ja var nostāties blakus
            var ax = Math.min(x + 15, l.x + l.w / 2) - Math.max(x - 15, l.x - l.w / 2), ay = Math.min(y, l.y - l.uz) - Math.max(y - 26, l.y - l.uz - l.h);
            return a + (ax > 0 && ay > 0 ? 5 + ax * ay / 40 : 0);
        });
        if (!es.cels) es.merkis = null;
    }
    function uzVietu(x, y) {
        aizvertKarti();
        if (es.sken || pareja) return;
        es.merkis = null;
        es.cels = celsUz(function (a, b, n) { return Math.hypot(a - x, b - y) + n * .01; });
        punkts = es.cels && es.cels.length ? { x: es.cels[es.cels.length - 1][0], y: es.cels[es.cels.length - 1][1], t: 0 } : null;
    }
    var punkts = null;

    // ================= Skenēšana un kartīte =================
    var SK_LAIKS = mierigi ? .15 : 1.1, dalinas = [], atvertais = null, kartesT = 0;
    function skenet(l) {
        es.cels = null; es.merkis = null; es.solis = 0;
        var dx = l.x - es.x;
        es.virz = dx < 0 ? 'kreisi' : 'labi';
        if (l.darbs) { if (Math.abs(dx) < 14) es.virz = l.y < es.y ? 'augsa' : 'leja'; l.darbs(); return; }
        if (!solisNr) { raditDomu('Viss ir tik pelēks… Kas ir tajā kastē?'); return; }
        if (l.v.id === 'puerta' && solisNr < 3) { raditDomu('Durvis ir aizslēgtas. Vajag atslēgu.'); return; }
        if (irAtrasts(l)) {
            if (l.v.id === 'puerta') uzPasauli('casa');
            else if (l.v.id === 'casa') iet('casa', 250, 88, 'leja');
            else raditKarti(l);
            return;
        }
        es.sken = l; l.sk = 0;
        pipet([[420, 0], [560, .28], [700, .56], [880, .84]], .1, 'square', .025);
    }
    function irAtrasts(l) { return !l.v || atrasti.indexOf(l.v.id) >= 0; }
    function noskenets(l) {
        es.sken = null; l.sk = -1;
        atrasti.push(l.v.id); glabat();
        if (!mierigi) for (var n = 0; n < 26; n++) {
            var a = n / 26 * Math.PI * 2, s = 30 + hash(n, 5) * 40;
            dalinas.push({ x: l.x, y: l.y - l.uz - l.h / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, t: .7 + hash(n, 8) * .3, c: ['#F2C46A', '#E8796B', '#FFFDF8', '#7FD0CC'][n % 4] });
        }
        pipet([[660, 0], [880, .09], [1320, .18]], .16, 'triangle', .07);
        skaits(); zona(true); uzdevums();
        raditKarti(l, 380);
    }
    function karteBilde(c, kanva, izm) {
        var m = Math.max(1, Math.floor(izm / Math.max(c.width, c.height)));
        // liels zīmējums: audekls lielāks par izm, CSS to samazina
        var pilns = Math.max(izm, c.width, c.height);
        kanva.width = kanva.height = pilns;
        var g = kanva.getContext('2d'); g.imageSmoothingEnabled = false;
        g.drawImage(c, Math.round((pilns - c.width * m) / 2), Math.round((pilns - c.height * m) / 2), c.width * m, c.height * m);
    }
    function raditKarti(l, pauze) {
        var v = l.v;
        atvertais = l;
        $('sp-es').innerHTML = '<i>' + v.art + '</i> ' + v.es;
        $('sp-lv').textContent = v.lv;
        $('sp-karte').hidden = false;
        merit();
        clearTimeout(kartesT);
        if (skana) kartesT = setTimeout(function () { runa(v); }, pauze || 0);
    }
    // Vārda burbulis virs lietas (ja augšā nav vietas, zem tās): izmēri (CSS px) un vieta katrā kadrā
    var burb = { w: 0, h: 0, vid: null };
    function merit() { var k = $('sp-karte'); burb.w = k.offsetWidth; burb.h = k.offsetHeight; burb.vid = document.querySelector('.sp-vidus').getBoundingClientRect(); }
    function novietot() {
        if (!atvertais) return;
        var l = atvertais, x = (l.x - Math.round(kam.x)) * M, aug = l.y - l.uz - l.h, k = $('sp-karte').style;
        var kr = Math.max(8, Math.min(innerWidth - burb.w - 8, x - burb.w / 2));
        var brivs0 = kr < burb.vid.right + 8 && kr + burb.w > burb.vid.left - 8 ? burb.vid.bottom + 8 : 64; // zem uzdevuma vai zem stūra pogām
        var zem = (aug - kam.my) * M - 14 - burb.h < brivs0; // pēc kameras galamērķa, lai burbulis nelēkā
        var y = zem ? (l.y - l.uz - Math.round(kam.y)) * M + 14 : (aug - Math.round(kam.y)) * M - 14 - burb.h;
        $('sp-karte').classList.toggle('sp-zem', zem);
        k.left = Math.round(kr) + 'px'; k.top = Math.round(Math.max(8, y)) + 'px';
        k.setProperty('--aste', Math.round(Math.max(18, Math.min(burb.w - 18, x - kr))) + 'px');
    }
    function aizvertKartiKlusi() { atvertais = null; $('sp-karte').hidden = true; clearTimeout(kartesT); }
    function aizvertKarti() {
        if (!atvertais) return;
        atvertais = null; $('sp-karte').hidden = true; clearTimeout(kartesT);
        stasts();
    }
    var beigas = $('sp-beigas');

    // ================= Stāsts =================
    function ir(id) { return atrasti.indexOf(id) >= 0; }
    function zonaGatava(z, izn) { return V.every(function (v) { return v.zona !== z || (izn || []).indexOf(v.id) >= 0 || ir(v.id); }); }
    function zonaSk(z, izn) { var q = V.filter(function (v) { return v.zona === z && (izn || []).indexOf(v.id) < 0; }); return q.filter(function (v) { return ir(v.id); }).length + '/' + q.length; }
    var VELAK = ['llave', 'puerta'];
    // uzd = uzdevuma teksts; m = mērķi (vārda id, varonis vai lietas id); gatavs = solis izpildās pats; runa = saruna, kas soli pabeidz
    var SOLI = [
        { uzd: 'Paskaties, kas ir kastē', m: ['kaste'] },
        { uzd: function () { return 'Noskenē lietas mājās: ' + zonaSk('casa', VELAK); }, zona: 'casa', gatavs: function () { return zonaGatava('casa', VELAK); }, pec: 'atslega' },
        { uzd: 'Noskenē to, kas nokrita uz grīdas', m: ['llave'], gatavs: function () { return ir('llave'); } },
        { uzd: 'Atver durvis', m: ['puerta'], gatavs: function () { return ir('puerta') && sk === 'pasaule'; }, pec: 'ara' },
        { uzd: 'Parunā ar Rosu pie strūklakas', m: ['rosa'], runa: 'rosa' },
        { uzd: 'Ej uz maiznīcu un parunā ar Pako', m: ['paco'], runa: 'paco1' },
        { uzd: function () { return 'Noskenē lietas maiznīcā: ' + zonaSk('panaderia'); }, zona: 'panaderia', gatavs: function () { return zonaGatava('panaderia'); } },
        { uzd: 'Parunā ar Pako', m: ['paco'], runa: 'paco2' },
        { uzd: function () { return 'Tortei vajag: ' + (ir('huevo') ? '✓ olu' : 'olu') + ', ' + (karogi.abols ? '✓ ābolu' : 'ābolu'); },
            m: function () { return (ir('huevo') ? [] : ['huevo']).concat(karogi.abols ? [] : [ir('manzana') ? 'lola' : 'manzana']); }, gatavs: function () { return ir('huevo') && karogi.abols; } },
        { uzd: 'Aiznes olu un ābolu Pako', m: ['paco'], runa: 'paco3' },
        { uzd: 'Pludmalē parunā ar kapteini Marko', m: ['capitan'], runa: 'capitan1' },
        { uzd: 'Noskenē kuģi', m: ['barco'], gatavs: function () { return ir('barco'); } },
        { uzd: 'Parunā ar kapteini Marko', m: ['capitan'], runa: 'capitan2' },
        { uzd: function () { return 'Atgriez pasaulei krāsas: vēl ' + pelekas().length; }, m: pelekas, gatavs: function () { return !pelekas().length; }, pec: 'krasas' },
        { uzd: 'Paņem torti pie Pako', m: ['paco'], runa: 'paco4' },
        { uzd: 'Laukumā satiec vecmāmiņu', m: ['abuela'], runa: 'abuela' },
        { uzd: 'Noskenē torti', m: ['tarta'], gatavs: function () { return ir('tarta'); }, pec: 'beigas' },
        { uzd: '' }
    ];
    function pelekas() { return V.filter(function (v) { return v.id !== 'tarta' && !ir(v.id); }).map(function (v) { return v.id; }); }
    function uzdevums() {
        var u = SOLI[solisNr].uzd; u = typeof u === 'function' ? u() : u;
        $('sp-uzd').textContent = u; $('sp-uzd').hidden = !u;
    }
    function uzSoli(n) { solisNr = n; glabat(); atjaunotSkatuvi(); uzdevums(); stasts(); }
    // Pārbauda, vai solis izpildīts (pēc katra vārda, sarunas un skatuves maiņas)
    function stasts() {
        uzdevums();
        if (saruna || es.sken || atvertais || pareja) return;
        var s = SOLI[solisNr];
        if (s.gatavs && s.gatavs()) {
            pipet([[523, 0], [659, .1], [784, .2]], .16, 'triangle', .06);
            var n = solisNr + 1;
            if (s.pec) { solisNr = n; glabat(); atjaunotSkatuvi(); uzdevums(); sarunat(ST[s.pec], function () { if (n === 17) beigas.showModal(); stasts(); }); } else uzSoli(n);
        }
    }
    var plapas = {};
    function runatAr(id) {
        var s = SOLI[solisNr];
        if (s.runa && s.m[0] === id) { sarunat(ST[s.runa], function () { uzSoli(solisNr + 1); }); return; }
        if (id === 'lola' && solisNr === 8 && !karogi.abols) {
            if (!ir('manzana')) sarunat(ST.lola0); else sarunat(ST.lola, function () { karogi.abols = 1; glabat(); stasts(); });
            return;
        }
        if (id === 'capitan' && solisNr === 11) { sarunat(ST.atgadinat.capitan); return; }
        if (id === 'paco' && solisNr === 6) { sarunat(ST.atgadinat.paco6); return; }
        if (id === 'paco' && solisNr === 8) { sarunat(ST.atgadinat.paco8); return; }
        var pl = ST.sveiki[id]; plapas[id] = plapas[id] || 0; sarunat(pl[plapas[id]++ % pl.length]);
    }
    // Kur šobrīd jāiet: lieta šajā skatuvē (vai durvis uz pareizo skatuvi)
    function merkaLieta() {
        var s = SOLI[solisNr], ids = typeof s.m === 'function' ? s.m() : s.m, r = null, m = 1e9;
        function atrast(id, kur) { return kur.filter(function (l) { return (l.v && l.v.id === id && !(id === 'casa' && s.zona)) || l.varonis === id || l.id === id; })[0]; }
        if (!ids) {
            if (!s.zona) return null;
            if (sk !== s.zona) ids = [sk === 'pasaule' ? (s.zona === 'casa' ? 'casa' : 'uz-panaderia') : (sk === 'casa' ? 'puerta' : 'iziet')]; else return null;
        }
        ids.forEach(function (id) {
            var l = atrast(id, meklejamas);
            if (!l) {
                var cita = Object.keys(SK).filter(function (q) { return atrast(id, SK[q].visas.filter(function (l) { return !l.ja || l.ja(); })); })[0];
                l = atrast(sk === 'casa' ? 'puerta' : sk === 'panaderia' ? 'iziet' : cita === 'panaderia' ? 'uz-panaderia' : 'casa', meklejamas);
            }
            if (!l) return;
            var d = Math.hypot(l.x - es.x, l.y - es.y); if (d < m) { m = d; r = l; }
        });
        return r;
    }

    // ================= Saruna =================
    var saruna = null, R = $('sp-runa');
    function sarunat(rindas, pec) {
        aizvertKartiKlusi(); taust = {}; es.cels = null; es.merkis = null; es.solis = 0;
        var r = [];
        rindas.forEach(function (q) { if (q.minas) minas(q.minas).forEach(function (m) { r.push(m); }); else r.push(q); });
        saruna = { r: r, i: 0, pec: pec }; R.hidden = false; raditRindu(r[0]);
    }
    function minas(n) { // atkārtošana: nejauši jau atrasti vārdi, trīs atbildes
        function jaukt(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
        var q = jaukt(V.filter(function (v) { return ir(v.id); }));
        return q.slice(0, n).map(function (v) {
            var citi = jaukt(q.filter(function (w) { return w !== v; })).slice(0, 2);
            return { k: 'abuela', a: ST.mina.a, es: ST.mina.es, lv: ST.mina.lv, bilde: v.lieta, v: jaukt([v].concat(citi)).map(function (w) {
                return w === v ? { ok: 1, a: v.id, es: v.art + ' ' + v.es, lv: v.lv } : { es: w.art + ' ' + w.es, atb: ST.minaNe };
            }) };
        });
    }
    function varonaBilde(k, kanva) {
        if (k === 'empa') { var c = audekls(38, 40); c.getContext('2d').drawImage(sprits('leja', 0), 0, 8); karteBilde(c, kanva, 48); return; }
        Object.keys(SK).forEach(function (q) { SK[q].visas.forEach(function (l) { if (l.varonis === k) karteBilde(l.b[0], kanva, 48); }); });
    }
    function raditRindu(q, atpakal) { // atpakal = rinda ar variantiem, pie kuras atgriezties
        saruna.q = q; saruna.atpakal = atpakal;
        if (q.k && q.k !== 'empa') saruna.ar = meklejamas.filter(function (l) { return l.varonis === q.k; })[0];
        R.classList.toggle('sp-stastitajs', !!q.n);
        $('sp-runa-bilde').hidden = !!q.n;
        if (q.bilde) karteBilde(q.bilde.b[0], $('sp-runa-bilde'), 48); else if (q.k) varonaBilde(q.k, $('sp-runa-bilde'));
        $('sp-runa-vards').textContent = q.k ? VARONI[q.k] : '';
        $('sp-runa-es').textContent = q.es || '';
        $('sp-runa-lv').textContent = q.n || q.slept || q.lv || '';
        $('sp-runa-klausities').hidden = !q.a;
        var a = $('sp-atbildes'); a.textContent = '';
        (q.v || []).forEach(function (v) {
            var b = document.createElement('button'); b.type = 'button'; b.className = 'sp-atbilde'; b.textContent = v.es || v.lv; if (v.es) b.lang = 'es';
            if (v.nepareizi) b.disabled = true;
            b.onclick = function () {
                if (!v.ok) { v.nepareizi = 1; raditRindu(v.atb, q); return; }
                q.v.forEach(function (w) { delete w.nepareizi; });
                pipet([[660, 0], [880, .09]], .14, 'triangle', .05);
                if (v.tad) saruna.r.splice(saruna.i + 1, 0, v.tad);
                if (v.es) raditRindu({ k: 'empa', a: v.a, es: v.es, lv: v.lv }); else talak();
            };
            a.appendChild(b);
        });
        $('sp-talak').hidden = !!q.v;
        balss.pause(); clearTimeout(kartesT);
        if (skana && q.a) kartesT = setTimeout(function () { runaFailu(q.a, q.es); }, 200);
        (q.v ? a.querySelector('button:not([disabled])') : $('sp-talak')).focus({ preventScroll: true });
    }
    function talak() {
        if (!saruna) return;
        if (saruna.atpakal) { raditRindu(saruna.atpakal); return; }
        if (++saruna.i < saruna.r.length) { raditRindu(saruna.r[saruna.i]); return; }
        var pec = saruna.pec; saruna = null; R.hidden = true; balss.pause(); clearTimeout(kartesT); K.focus({ preventScroll: true });
        if (pec) pec();
    }
    function raditDomu(teksts) { sarunat([{ n: teksts }]); }

    // ================= Skaņa =================
    var ac = null, balss = new Audio();
    function runa(v) { runaFailu(v.id, v.art + ' ' + v.es); }
    function runaFailu(fails, teksts) {
        balss.pause();
        balss.src = 'skanas/' + fails + '.mp3';
        balss.play().catch(function (e) {
            if (e.name !== 'NotSupportedError' || !window.speechSynthesis) return;
            var u = new SpeechSynthesisUtterance(teksts); u.lang = 'es-ES'; u.rate = .85;
            speechSynthesis.cancel(); speechSynthesis.speak(u);
        });
    }
    function pipet(notis, ilg, forma, sk) {
        if (!skana) return;
        try {
            ac = ac || new (window.AudioContext || window.webkitAudioContext)();
            if (ac.state === 'suspended') ac.resume();
            notis.forEach(function (n) {
                var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + n[1];
                o.type = forma; o.frequency.value = n[0];
                g.gain.setValueAtTime(sk, t); g.gain.exponentialRampToValueAtTime(.0001, t + ilg);
                o.connect(g).connect(ac.destination); o.start(t); o.stop(t + ilg);
            });
        } catch (e) {}
    }

    // ================= Ekrāns un kamera =================
    var K = $('sp-pasaule'), g = K.getContext('2d'), M = 3, kam = { x: 0, y: 0, ok: false }, fons = null;
    function izmers() {
        var w = innerWidth, h = innerHeight, dpr = window.devicePixelRatio || 1;
        var s = Math.max(2, Math.round(Math.sqrt(w * h / 90000)), Math.ceil(w / (56 * T)));
        var S = Math.max(1, Math.round(s * dpr)); M = S / dpr;
        K.width = Math.ceil(w / M); K.height = Math.ceil(h / M);
        K.style.width = K.width * M + 'px'; K.style.height = K.height * M + 'px';
        kam.ok = false;
    }
    addEventListener('resize', function () { izmers(); if (atvertais) merit(); }); izmers();
    function kamera(dt) {
        var fx = es.x, fy = es.y - 12, l = es.sken || atvertais, lejup = 0;
        if (l) { fx = (es.x + l.x) / 2; fy = (es.y + l.y - l.uz - l.h / 2) / 2; }
        if (saruna && saruna.ar) { fx = (es.x + saruna.ar.x) / 2; fy = (es.y + saruna.ar.y) / 2 - 12; // abi runātāji kadrā
            var kas = saruna.q.k === 'empa' ? es : saruna.ar, brivi = Math.max(0, K.width / 2 - 24); fx = Math.max(kas.x - brivi, Math.min(kas.x + brivi, fx)); } // runātājs noteikti
        if (saruna) { lejup = (R.offsetHeight + 32) / M; fy += lejup / 2; }
        var x = Math.max(0, Math.min(PW - K.width, fx - K.width / 2)), y = Math.max(0, Math.min(PH + lejup - K.height, fy - K.height / 2));
        if (K.width > PW) x = (PW - K.width) / 2;
        if (K.height > PH) y = (PH - K.height + lejup) / 2;
        kam.my = y;
        var k = kam.ok && !mierigi ? 1 - Math.exp(-dt * 6) : 1;
        kam.x += (x - kam.x) * k; kam.y += (y - kam.y) * k; kam.ok = true;
    }

    // ================= Cikls =================
    var taust = {}, laiks = 0, prieks = null, atn = 0;
    var VIRZ = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] };
    function logsVala() { return !!saruna || !!pareja || !!document.querySelector('dialog[open]'); }

    function solis(dt) {
        laiks += dt;
        if (pareja) { pareja.t += dt * (mierigi ? 20 : 3.5); if (pareja.t >= 1 && pareja.d) { var d0 = pareja.d; pareja.d = null; var p0 = pareja; pareja = null; p0.t = 1; atn = 1; d0(); } }
        else if (atn > 0) atn = Math.max(0, atn - dt * (mierigi ? 20 : 3.5));
        var dx = 0, dy = 0, atr = 82 * dt;
        if (es.sken) {
            es.sken.sk += dt / SK_LAIKS;
            if (es.sken.sk >= 1) noskenets(es.sken);
        } else if (!logsVala()) {
            Object.keys(taust).forEach(function (k) { if (taust[k]) { dx += VIRZ[k][0]; dy += VIRZ[k][1]; } });
            if (dx || dy) {
                es.cels = null; es.merkis = null; aizvertKarti();
                var n = Math.hypot(dx, dy); dx = Math.sign(dx) * atr / (n > 1 ? 1.41 : 1); dy = Math.sign(dy) * atr / (n > 1 ? 1.41 : 1);
                // ja stāv jau šaurā vietā, ļauj izkustēties
                var iestr = !kaste(es.x, es.y);
                if (kaste(es.x + dx, es.y) || iestr && brivs(es.x + dx, es.y)) es.x += dx;
                if (kaste(es.x, es.y + dy) || iestr && brivs(es.x, es.y + dy)) es.y += dy;
            } else if (es.cels) {
                var atl = atr;
                while (atl > 0 && es.cels.length) {
                    var m = es.cels[0], a = m[0] - es.x, b = m[1] - es.y, d = Math.hypot(a, b);
                    if (d <= atl) { es.x = m[0]; es.y = m[1]; atl -= d; es.cels.shift(); if (d > .01) { dx = a; dy = b; } }
                    else { es.x += a / d * atl; es.y += b / d * atl; dx = a; dy = b; atl = 0; }
                }
                if (!es.cels.length) { es.cels = null; punkts = null; if (es.merkis) { skenet(es.merkis); dx = dy = 0; } }
            }
        }
        if (dx || dy) {
            es.gaj += dt; es.solis = Math.floor(es.gaj * 7) % 2 + 1;
            es.virz = Math.abs(dx) >= Math.abs(dy) * .9 ? (dx < 0 ? 'kreisi' : 'labi') : dy < 0 ? 'augsa' : 'leja';
        } else { es.solis = 0; es.gaj = 0; }
        dalinas = dalinas.filter(function (p) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt; return p.t > 0; });
        kamera(dt); zona();
    }

    function tuvaka() {
        var m = 1e9, r = null, me = merkaLieta();
        meklejamas.forEach(function (l) { // stāsta mērķis un pelēkās lietas pirms jau atrastajām
            var a = attalums(l, es.x, es.y); if (a >= sniedz(l)) return;
            a += l === me ? -40 : l.v && irAtrasts(l) ? 40 : l.varonis ? 10 : 0;
            if (a < m) { m = a; r = l; }
        });
        return r;
    }

    function ramis(x, y, w, h, c) { // stūru rāmītis ap lietu
        g.fillStyle = c;
        [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(function (s) {
            g.fillRect(s[2] > 0 ? s[0] : s[0] - 5, s[1], 6, 1); g.fillRect(s[0], s[3] > 0 ? s[1] : s[1] - 5, 1, 6);
        });
    }
    function zimetLietu(l, kx, ky) {
        var b = l.b[0], x = Math.round(l.x - b.width / 2) - kx, y = l.y - (l.uz || 0) - b.height - ky;
        if (x > K.width || y > K.height || x + b.width < 0 || y + b.height < 0) return;
        if (!l.v) {
            if (l.id !== 'iziet') ena(l.x - kx, l.y - ky, b.width * (l.varonis ? .36 : .42));
            g.drawImage(l.varonis && !mierigi && (laiks + l.x * .37) % 4.2 < .13 ? l.b[1] : b, x, y + (!l.varonis || mierigi ? 0 : runaTagad(l.varonis) ? -Math.round(Math.abs(Math.sin(laiks * 9)) * 2) : (laiks * .7 + l.x * .1) % 1 < .5 ? 1 : 0)); return;
        }
        if (!l.uz && l.v.id !== 'toalla' && l.v.id !== 'puerta') ena(l.x - kx, l.y - ky, b.width * .42);
        if (irAtrasts(l)) {
            // atdzīvojusies: kadri + mazliet kustības
            var id = l.v.id, k = 0, oy = 0;
            if (!mierigi) {
                if (id === 'fuente') k = Math.floor(laiks * 8) % 3;
                else if (id === 'mariposa') { k = Math.floor(laiks * 7) % 2; oy = Math.round(3 * Math.sin(laiks * 2)); }
                else if (id === 'cangrejo') k = Math.floor(laiks * 4) % 2;
                else if (id === 'barco') oy = Math.round(Math.sin(laiks * 1.6));
                else if (id === 'pelota') oy = -Math.round(Math.max(0, Math.sin(laiks * 1.4) - .6) * 5 * Math.abs(Math.sin(laiks * 9)));
                else k = laiks % 3 < .5 ? 1 : 0;
            }
            g.drawImage(l.b[k], x, y + oy); return;
        }
        g.drawImage(l.pel, x, y);
        if (l.sk >= 0) {
            var r = Math.round(l.h * Math.min(1, l.sk));
            if (r > 0) g.drawImage(b, 0, 0, l.w, r, x, y, l.w, r);
        } else if (!mierigi) { // spīdums, lai pelēkās lietas var pamanīt
            var f = (laiks * .5 + l.x * .013) % 1;
            if (f < .22) { var q = Math.floor(f / .055), sx = x + Math.round(l.w * .72), sy = y + Math.round(l.h * .28), s = [1, 3, 2, 1][q] || 1; g.fillStyle = '#FFFDF8'; g.fillRect(sx - s, sy, s * 2 + 1, 1); g.fillRect(sx, sy - s, 1, s * 2 + 1); }
        }
    }
    function ena(x, y, r) { // pikseļu ēna
        g.fillStyle = 'rgba(30,46,41,.18)';
        for (var j = -2; j <= 2; j++) { var w = Math.round(r * Math.sqrt(1 - j * j / 7)); g.fillRect(Math.round(x - w), Math.round(y) + j - 1, w * 2, 1); }
    }
    function stars(kx, ky) { // skenera stars: rūtots trijstūris no rokas līdz skenēšanas līnijai
        var l = es.sken, x0 = Math.round(es.x + (es.virz === 'kreisi' ? -15 : 17)) - kx, y0 = Math.round(es.y - 9) - ky;
        var xa = Math.round(l.x - l.w / 2) - kx, xb = xa + l.w, y = Math.round(l.y - l.uz - l.h + l.h * l.sk) - ky;
        g.fillStyle = '#FFE59A';
        var ya = Math.min(y, y0), yb = Math.max(y, y0);
        if (yb - ya < 2) { yb = ya + 2; }
        for (var py = ya; py < yb; py++) {
            var t = Math.min(1, Math.abs(py - y0) / Math.max(2, Math.abs(y - y0))), a = Math.round(x0 + (xa - x0) * t), b = Math.round(x0 + (xb - x0) * t);
            for (var px = a + ((a + py) % 2 ? 1 : 0); px < b; px += 2) g.fillRect(px, py, 1, 1);
        }
        g.fillStyle = '#FFFDF8'; g.fillRect(xa - 2, y, l.w + 4, 1); g.fillStyle = '#F2C46A'; g.fillRect(xa - 2, y + 1, l.w + 4, 1);
        ramis(xa - 4, Math.round(l.y - l.uz - l.h) - ky - 4, l.w + 7, l.h + 7, '#FFFDF8');
    }

    function zimet() {
        var kx = Math.round(kam.x), ky = Math.round(kam.y);
        g.fillStyle = SK[sk].tumss; g.fillRect(0, 0, K.width, K.height);
        g.drawImage(fons, -kx, -ky);
        // viļņi
        for (var i = 0; sk === 'pasaule' && i < 70; i++) {
            var vx = Math.floor(hash(i, 41) * PW), vy = Math.floor(krasts(vx) + 12 + hash(i, 43) * 86), f = mierigi ? .5 : (laiks * .3 + hash(i, 47)) % 1;
            if (f > .6 || uzLaipas(vx, vy) || uzLaipas(vx + 7, vy)) continue;
            g.fillStyle = 'rgba(243,251,244,.6)'; g.fillRect(vx - kx + Math.floor(f * 6), vy - ky, 3 + Math.round(4 * Math.sin(f / .6 * Math.PI)), 1);
        }
        lamas.forEach(function (l) { g.drawImage(l.b[0], Math.round(l.x - l.b[0].width / 2) - kx, l.y - l.b[0].height - ky); });
        if (punkts) { var r = Math.floor(laiks * 4) % 2; g.fillStyle = '#FFFDF8'; ramis(punkts.x - kx - 6 + r, punkts.y - ky - 6 + r, 12 - 2 * r, 12 - 2 * r, '#FFFDF8'); }

        lietas.concat([es]).sort(function (a, b) { return a.y + (a.z || 0) - b.y - (b.z || 0); }).forEach(function (l) {
            if (l !== es) { zimetLietu(l, kx, ky); return; }
            var x = Math.round(es.x), y = Math.round(es.y), mirk = !mierigi && !es.sken && laiks % 4.5 < .13;
            ena(x - kx, y + 1 - ky, 13);
            g.drawImage(sprits(es.virz, es.solis, mirk, !!es.sken), x - 15 - NX - kx, y - 18 - NY - ky - (!mierigi && runaTagad('empa') ? Math.round(Math.abs(Math.sin(laiks * 9)) * 2) : 0));
        });
        if (es.sken) stars(kx, ky);
        else if (!logsVala() && !atvertais) {
            var t = prieks && !es.cels ? prieks : es.merkis || tuvaka();
            if (t) { var p = Math.floor(laiks * 3) % 2; ramis(Math.round(t.x - t.w / 2) - kx - 3 - p, t.y - t.uz - t.h - ky - 3 - p, t.w + 5 + 2 * p, t.h + 5 + 2 * p, '#FFFDF8'); }
            raditajs(kx, ky);
        }
        if (!saruna && !es.sken) izsaukums(kx, ky);
        if (saruna && saruna.q.em) emocija(kx, ky);
        dalinas.forEach(function (d) { g.fillStyle = d.c; var s = d.t > .3 ? 2 : 1; g.fillRect(Math.round(d.x) - kx, Math.round(d.y) - ky, s, s); });
        var tums = pareja ? pareja.t : atn;
        if (tums > 0) { g.fillStyle = 'rgba(30,20,12,' + Math.min(1, Math.ceil(tums * 5) / 5) + ')'; g.fillRect(0, 0, K.width, K.height); }
    }
    function runaTagad(id) { return !!saruna && saruna.q.k === id && !saruna.q.bilde; }
    var EMOCIJAS = { // K = kontūra, pārējie burti = krāsas
        sirds: ['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'],
        nots: ['..KKKKK', '..KBBBK', '..KBKBK', '.KKBKBK', 'KBBKBBK', 'KBBKBBK', '.KK.KK.'],
        dusmas: ['KK...KK', 'KRK.KRK', '.KRKRK.', '..KRK..', '.KRKRK.', 'KRK.KRK', 'KK...KK'],
        sviedri: ['...K...', '..KZK..', '..KZK..', '.KZZZK.', '.KWZZK.', '.KZZZK.', '..KKK..'],
        izsauc: ['.KKK.', '.KYK.', '.KYK.', '.KYK.', '.KKK.', '.KYK.', '.KKK.']
    }, EMKR = { K: '#4A2810', R: '#DE4B3A', W: '#FFFDF8', B: '#3F8FB5', Z: '#7FC4DC', Y: '#F2C46A' };
    function emocija(kx, ky) {
        var l = saruna.q.k === 'empa' ? { x: es.x, y: es.y, h: 28 } : meklejamas.filter(function (q) { return q.varonis === saruna.q.k; })[0], m = EMOCIJAS[saruna.q.em];
        if (!l || !m) return;
        var x = Math.round(l.x) + 13 - kx, y = Math.round(l.y) - l.h - 6 - ky + (mierigi ? 0 : Math.round(Math.sin(laiks * 5)));
        m.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = EMKR[r[i]]; g.fillRect(x + i, y + j, 1, 1); } });
    }
    function izsaukums(kx, ky) { // dzeltena "!" virs stāsta mērķa
        var l = merkaLieta(); if (!l) return;
        var x = Math.round(l.x) - kx, y = l.y - l.uz - l.h - ky - 14 + (mierigi ? 0 : Math.round(Math.sin(laiks * 4)));
        g.fillStyle = '#4A2810'; g.fillRect(x - 3, y - 1, 6, 13); g.fillStyle = '#F2C46A'; g.fillRect(x - 2, y, 4, 7); g.fillRect(x - 2, y + 8, 4, 3); g.fillStyle = '#FFF1B0'; g.fillRect(x - 2, y, 1, 7);
    }
    // Ja ekrānā nav nevienas pelēkas lietas: bultiņa malā uz tuvāko
    function raditajs(kx, ky) {
        var l = merkaLieta(), m = 1e9, st = !!l;
        if (l && l.x - kx > 0 && l.x - kx < K.width && l.y - l.uz - l.h / 2 - ky > 0 && l.y - l.uz - l.h / 2 - ky < K.height) return;
        for (var i = 0; !st && i < meklejamas.length; i++) {
            var q = meklejamas[i]; if (irAtrasts(q)) continue;
            var x = q.x - kx, y = q.y - q.uz - q.h / 2 - ky;
            if (x > 0 && y > 0 && x < K.width && y < K.height) return;
            var d = Math.hypot(q.x - es.x, q.y - es.y); if (d < m) { m = d; l = q; }
        }
        if (!l) return;
        var cx = es.x - kx, cy = es.y - 10 - ky, dx = l.x - es.x, dy = l.y - es.y, ma = 14, au = Math.ceil(62 / M) + 12, k = 1e9;
        if (dx > 0) k = Math.min(k, (K.width - ma - cx) / dx); if (dx < 0) k = Math.min(k, (ma - cx) / dx);
        if (dy > 0) k = Math.min(k, (K.height - ma - cy) / dy); if (dy < 0) k = Math.min(k, (au - cy) / dy);
        k = Math.max(0, k);
        var a = Math.atan2(dy, dx), z = mierigi ? 0 : Math.round(2 * Math.sin(laiks * 5)), px = cx + dx * k + Math.cos(a) * z, py = cy + dy * k + Math.sin(a) * z;
        for (var yy = -9; yy <= 9; yy++) for (var xx = -9; xx <= 9; xx++) {
            var u = xx * Math.cos(a) + yy * Math.sin(a), v = Math.abs(-xx * Math.sin(a) + yy * Math.cos(a));
            var ieks = u > -4 && u < 6 && v < (6 - u) * .62, mala = u > -5.6 && u < 8 && v < (8 - u) * .62 + .4;
            if (mala) { g.fillStyle = ieks ? '#F2C46A' : '#4A2810'; g.fillRect(Math.round(px + xx), Math.round(py + yy), 1, 1); }
        }
    }

    // ================= Saskarne =================
    function kuraZona() { return sk !== 'pasaule' ? sk : es.y > smiltis(es.x) ? 'playa' : es.x < 300 ? 'campo' : es.x > 596 ? 'mercado' : 'plaza'; }
    var pedZ = '';
    function skZona(id) { var v = V.filter(function (w) { return w.zona === id; }); return v.filter(function (w) { return atrasti.indexOf(w.id) >= 0; }).length + '/' + v.length; }
    function zona(spiest) {
        var id = kuraZona(); if (id === pedZ && !spiest) return; pedZ = id;
        var q = ZONAS.filter(function (w) { return w.id === id; })[0];
        $('sp-zona').innerHTML = '<b lang="es">' + q.es + '</b><span>' + q.lv + ', vārdi ' + skZona(id) + '</span>';
    }
    function skaits() { $('sp-skaits').textContent = atrasti.length + '/' + V.length; }
    function burtnica() {
        var s = $('sp-saraksts'); s.textContent = '';
        ZONAS.forEach(function (q) {
            var h = document.createElement('h3'); h.innerHTML = '<b lang="es">' + q.es + '</b><span>' + skZona(q.id) + '</span>'; s.appendChild(h);
            var u = document.createElement('ul'); u.className = 'sp-rezgis'; s.appendChild(u);
            V.filter(function (v) { return v.zona === q.id; }).forEach(function (v) {
                var ir = irAtrasts(v.lieta), li = document.createElement('li'), b = document.createElement(ir ? 'button' : 'div'), c = audekls(1, 1);
                b.className = 'sp-vards'; if (ir) { b.type = 'button'; b.onclick = function () { runa(v); }; }
                karteBilde(ir ? v.lieta.b[0] : v.lieta.pel, c, 48); b.appendChild(c);
                var t = document.createElement('span');
                t.innerHTML = ir ? '<b lang="es">' + v.art + ' ' + v.es + '</b><small>' + v.lv + '</small>' : '<small>Vēl nav atrasts</small>';
                b.appendChild(t); li.appendChild(b); u.appendChild(li);
            });
        });
        $('sp-burtnica').showModal(); $('sp-burtnica').scrollTop = 0;
    }
    function skanasPoga() { $('sp-skana').setAttribute('aria-pressed', skana); }

    // peles / pirksta vieta -> pasaule
    function vieta(e) { return { x: e.clientX / M + Math.round(kam.x), y: e.clientY / M + Math.round(kam.y) }; }
    function lietaPie(p) {
        var r = null;
        meklejamas.forEach(function (l) {
            var mx = Math.max(3, (44 / M - l.w) / 2), my = Math.max(3, (44 / M - l.h) / 2), aug = l.y - l.uz - l.h;
            if (p.x > l.x - l.w / 2 - mx && p.x < l.x + l.w / 2 + mx && p.y > aug - my && p.y < l.y - l.uz + my && (!r || l.liela < r.liela)) r = l;
        });
        return r;
    }
    K.addEventListener('pointerdown', function (e) {
        if (e.button || saruna) return;
        var p = vieta(e), l = lietaPie(p);
        if (l) uzLietu(l); else uzVietu(p.x, p.y);
    });
    K.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; prieks = saruna ? null : lietaPie(vieta(e)); K.classList.toggle('uz-lietas', !!prieks); });
    K.addEventListener('pointerleave', function () { prieks = null; });
    addEventListener('keydown', function (e) {
        if (saruna && /^Arrow(Up|Down)$/.test(e.code)) { // atbildes ar bultiņām
            var bb = [].slice.call(R.querySelectorAll('.sp-atbilde:not([disabled])')), n = bb.indexOf(document.activeElement);
            if (bb.length) { e.preventDefault(); bb[(n + (e.code === 'ArrowDown' ? 1 : -1) + bb.length) % bb.length].focus(); }
        }
        if (logsVala() || e.ctrlKey || e.metaKey || e.altKey) return;
        if (VIRZ[e.code]) { taust[e.code] = true; prieks = null; e.preventDefault(); }
        else if (e.code === 'Escape') aizvertKarti();
        else if ((e.code === 'Space' || e.code === 'Enter') && (document.activeElement === K || document.activeElement === document.body)) {
            e.preventDefault(); if (e.repeat || es.sken) return;
            if (atvertais) { aizvertKarti(); return; }
            var l = tuvaka(); if (l) skenet(l);
        }
    });
    addEventListener('keyup', function (e) { taust[e.code] = false; });
    addEventListener('blur', function () { taust = {}; });
    $('sp-klausities').onclick = function () { if (atvertais) runa(atvertais.v); };
    $('sp-talak').onclick = talak;
    $('sp-runa-klausities').onclick = function () { if (saruna) runaFailu(saruna.q.a, saruna.q.es); };
    $('sp-karte-aizvert').onclick = function () { K.focus({ preventScroll: true }); aizvertKarti(); };
    $('sp-atvert').onclick = function () { taust = {}; burtnica(); };
    $('sp-skana').onclick = function () { skana = !skana; if (!skana) balss.pause(); skanasPoga(); glabat(); };
    $('sp-sakt').onclick = function () { $('sp-sakums').close(); pipet([[523, 0], [659, .1], [784, .2]], .16, 'triangle', .06); stasts(); };
    $('sp-no-jauna').onclick = function () {
        if (!confirm('Sākt stāstu no jauna? Visi atrastie vārdi atkal kļūs pelēki.')) return;
        atrasti = []; solisNr = 0; karogi = {}; glabat(); location.reload();
    };
    [].forEach.call(document.querySelectorAll('[data-aizvert]'), function (b) { b.onclick = function () { b.closest('dialog').close(); }; });
    [].forEach.call(document.querySelectorAll('dialog'), function (d) { d.addEventListener('close', function () { if (!saruna) K.focus({ preventScroll: true }); }); });

    $('sp-sakums-empa').innerHTML = EMPA.svg('sveicina', { scale: 3, hat: hat });
    $('sp-beigas-empa').innerHTML = EMPA.svg('vicina', { scale: 3, hat: hat });
    if (solisNr < 4) uzSkatuvi('casa', 136, 170); else uzSkatuvi('pasaule', 448, 160);
    if (solisNr === 3 && ir('puerta')) uzSkatuvi('pasaule', 448, 160);
    skaits(); skanasPoga(); uzdevums();
    if (solisNr) $('sp-sakums-teksts').textContent = solisNr === 17 ? 'Stāsts ir galā, un pasaule atkal ir krāsaina. Vari pastaigāties un atkārtot vārdus.' : 'Tavs stāsts ir saglabāts. Tagad: ' + $('sp-uzd').textContent.replace(/^./, function (c) { return c.toLowerCase(); }) + '.';
    if (solisNr) $('sp-sakt').textContent = 'Turpināt ceļu';
    $('sp-sakums').showModal();

    window.SPELE.test = { es: es, kam: kam, novietot: novietot, uzLietu: uzLietu, solis: solis, zimet: zimet, attalums: attalums, SNIEDZ: SNIEDZ, celsUz: celsUz, merkaLieta: merkaLieta, talak: talak,
        stavoklis: function () { return { solis: solisNr, sk: sk, atrasti: atrasti.length, saruna: saruna && saruna.q, karte: !!atvertais, pareja: !!pareja, lietas: meklejamas }; } };

    var pirms = 0;
    requestAnimationFrame(function cikls(t) {
        // lēnā ierīcē: vairāki mazi soļi uz kadru, lai viņš ietu tikpat ātri
        var dt = Math.min(.6, (t - pirms) / 1000 || 0); pirms = t;
        for (; dt > .05; dt -= .05) solis(.05);
        solis(dt); zimet(); novietot();
        requestAnimationFrame(cikls);
    });
})();
