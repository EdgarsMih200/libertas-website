// Adventes 19. durvju dāvana: svētku e-kartīte (advente-kartite.html).
// Stils, valoda, vārdi un teksts glabājas tikai saitē (?tema=&valoda=&kam=&teksts=&no=&sniegs=0), serverī nekas netiek saglabāts.
(function () {
    var kartite = document.querySelector('[data-kt]');
    var f = document.querySelector('[data-kartite-forma]');
    if (!kartite || !f) return;
    var lapa = document.querySelector('.adv-dav-lapa');
    var aina = kartite.querySelector('[data-kt-aina]');
    var sniegsEl = kartite.querySelector('[data-kt-sniegs]');
    var sveiciensEl = kartite.querySelector('[data-kt-sveiciens]');
    var kamEl = kartite.querySelector('[data-kt-kam]');
    var tekstsEl = kartite.querySelector('[data-kt-teksts]');
    var noEl = kartite.querySelector('[data-kt-no]');
    var mazaKustiba = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- Sveicieni ----------
    var SV = {
        lv: { v: 'Priecīgus Ziemassvētkus!', a: 'un laimīgu Jauno gadu', lang: 'lv' },
        es: { v: '¡Feliz Navidad!', a: 'y próspero Año Nuevo', lang: 'es', tr: 'Priecīgus Ziemassvētkus un laimīgu Jauno gadu!' },
        en: { v: 'Merry Christmas', a: 'and a Happy New Year', lang: 'en', tr: 'Priecīgus Ziemassvētkus un laimīgu Jauno gadu!' },
        nb: { v: 'God jul', a: 'og godt nytt år', lang: 'nb', tr: 'Priecīgus Ziemassvētkus un laimīgu Jauno gadu!' },
        sv: { v: 'God jul', a: 'och gott nytt år', lang: 'sv', tr: 'Priecīgus Ziemassvētkus un laimīgu Jauno gadu!' }
    };
    var VISAS = [['es', 'spāniski'], ['en', 'angliski'], ['nb', 'norvēģiski'], ['sv', 'zviedriski']];

    // ---------- Ainavas (SVG, 500×300) ----------
    var rnd = (function () { var s = 7; return { reset: function (x) { s = x; }, n: function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; } }; })();
    function zvaigznes(sk, yMax, krasa, seed) {
        rnd.reset(seed); var o = '';
        for (var i = 0; i < sk; i++) {
            var x = (rnd.n() * 500).toFixed(1), y = (rnd.n() * yMax).toFixed(1), r = (.5 + rnd.n() * 1.3).toFixed(2);
            o += '<circle class="kt-mirgo" style="animation-delay:' + (rnd.n() * 4).toFixed(2) + 's" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + krasa + '"/>';
        }
        return o;
    }
    function zvaigzne(cx, cy, R, r, staru) {
        var p = [], n = staru * 2;
        for (var i = 0; i < n; i++) {
            var a = Math.PI * i / staru - Math.PI / 2, d = i % 2 ? r : R;
            p.push((cx + d * Math.cos(a)).toFixed(1) + ',' + (cy + d * Math.sin(a)).toFixed(1));
        }
        return p.join(' ');
    }
    function dzirkstele(x, y, s, krasa, del) {
        return '<path class="kt-mirgo" style="animation-delay:' + (del || 0) + 's" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-8L1.6-1.6 8 0 1.6 1.6 0 8-1.6 1.6-8 0-1.6-1.6z" fill="' + krasa + '"/>';
    }
    // Egle: 3 stāvi ar sniegu
    function egle(x, y, h, krasa, sniegs) {
        var w = h * .42, o = '<g transform="translate(' + x + ' ' + y + ')">';
        o += '<rect x="' + (-h * .03) + '" y="' + (-h * .1) + '" width="' + (h * .06) + '" height="' + (h * .12) + '" fill="' + krasa + '"/>';
        for (var i = 0; i < 3; i++) {
            var top = -h + i * h * .27, bot = top + h * .46, ww = w * (.55 + i * .22);
            o += '<path d="M0 ' + top.toFixed(1) + 'L' + ww.toFixed(1) + ' ' + bot.toFixed(1) + 'H' + (-ww).toFixed(1) + 'z" fill="' + krasa + '"/>';
            if (sniegs) o += '<path d="M0 ' + top.toFixed(1) + 'L' + (ww * .45).toFixed(1) + ' ' + (top + h * .2).toFixed(1) + 'Q0 ' + (top + h * .14).toFixed(1) + ' ' + (-ww * .45).toFixed(1) + ' ' + (top + h * .2).toFixed(1) + 'z" fill="' + sniegs + '"/>';
        }
        return o + '</g>';
    }
    function lode(cx, cy, r, grad, saite) {
        var o = '<line x1="' + cx + '" y1="0" x2="' + cx + '" y2="' + (cy - r - 6) + '" stroke="' + saite + '" stroke-width="1.2"/>';
        o += '<circle cx="' + cx + '" cy="' + (cy - r - 7) + '" r="4" fill="none" stroke="' + saite + '" stroke-width="1.5"/>';
        o += '<rect x="' + (cx - r * .24) + '" y="' + (cy - r - 5) + '" width="' + (r * .48) + '" height="' + (r * .26) + '" rx="2" fill="url(#k-zelts)"/>';
        o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + grad + ')"/>';
        return o;
    }
    function spidums(cx, cy, r) {
        return '<ellipse cx="' + (cx - r * .38) + '" cy="' + (cy - r * .4) + '" rx="' + (r * .22) + '" ry="' + (r * .13) + '" transform="rotate(-35 ' + (cx - r * .38) + ' ' + (cy - r * .4) + ')" fill="#fff" opacity=".55"/>';
    }
    function lapina(x, y, rot, krasa, s) {
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + (s || 1) + ')"><path d="M0 0C8-9 22-11 34-6 30-2 32 3 28 6 31 9 26 13 22 12 14 15 6 10 0 0z" fill="' + krasa + '"/><path d="M2 1C12 2 22 2 30 1" stroke="rgb(255 255 255 / .25)" stroke-width="1" fill="none"/></g>';
    }
    function ogas(x, y, s) {
        x = +x; y = +y;
        return '<g fill="#C1121F"><circle cx="' + x + '" cy="' + y + '" r="' + 4.5 * s + '"/><circle cx="' + (x + 7 * s) + '" cy="' + (y + 3 * s) + '" r="' + 4.5 * s + '"/><circle cx="' + (x + 2 * s) + '" cy="' + (y + 8 * s) + '" r="' + 4.5 * s + '"/></g>' +
            '<g fill="#fff" opacity=".6"><circle cx="' + (x - 1.4 * s) + '" cy="' + (y - 1.4 * s) + '" r="' + 1.2 * s + '"/><circle cx="' + (x + 5.6 * s) + '" cy="' + (y + 1.6 * s) + '" r="' + 1.2 * s + '"/></g>';
    }
    function radGrad(id, a, b, c) {
        return '<radialGradient id="' + id + '" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="' + a + '"/><stop offset=".5" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>';
    }

    var AINAS = {
        klasika: function () {
            var o = '<defs><radialGradient id="k-fons" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="#8E2639"/><stop offset=".7" stop-color="#5A1422"/><stop offset="1" stop-color="#3A0A15"/></radialGradient>' +
                radGrad('k-zelts', '#FFF3C9', '#E2B04A', '#7E5110') + radGrad('k-zals', '#6FAE88', '#245740', '#0B2419') + radGrad('k-krem', '#FFFFFF', '#F1E4CC', '#A98C62') + '</defs>';
            o += '<rect width="500" height="300" fill="url(#k-fons)"/>';
            o += dzirkstele(42, 48, .9, '#F2D18B', .2) + dzirkstele(205, 40, .6, '#F2D18B', 1.4) + dzirkstele(300, 92, .7, '#F2D18B', 2.1) + dzirkstele(462, 58, 1, '#F2D18B', .8) + dzirkstele(450, 200, .6, '#F2D18B', 2.8) + dzirkstele(60, 170, .7, '#F2D18B', 3.1) + dzirkstele(320, 250, .5, '#F2D18B', 1);
            o += lode(180, 136, 33, 'k-zelts', '#E2B04A') + spidums(180, 136, 33);
            o += '<polygon points="' + zvaigzne(180, 136, 14, 5.6, 5) + '" fill="#8A1C2C" opacity=".85"/>';
            o += lode(252, 186, 52, 'k-zals', '#E2B04A');
            o += '<ellipse cx="252" cy="186" rx="51" ry="11" fill="none" stroke="#E2B04A" stroke-width="4"/><ellipse cx="252" cy="166" rx="46" ry="9" fill="none" stroke="#E2B04A" stroke-width="1.5" opacity=".8"/><ellipse cx="252" cy="206" rx="46" ry="9" fill="none" stroke="#E2B04A" stroke-width="1.5" opacity=".8"/>';
            for (var i = 0; i < 7; i++) o += '<circle cx="' + (214 + i * 12.7) + '" cy="' + (186 + Math.sin(i / 6 * Math.PI) * 10).toFixed(1) + '" r="2.4" fill="#FFF3C9"/>';
            o += spidums(252, 186, 52);
            o += lode(324, 122, 30, 'k-krem', '#E2B04A') + '<polygon points="' + zvaigzne(324, 122, 14, 5.6, 5) + '" fill="#C9962E"/>' + spidums(324, 122, 30);
            // Āmuļa/plūškoka zari stūros
            o += lapina(-8, 18, 20, '#1F5136', 1.5) + lapina(4, -4, 50, '#2D6B47', 1.4) + lapina(-4, 40, -8, '#173D29', 1.3) + ogas(40, 24, 1.2);
            o += lapina(508, 16, 160, '#1F5136', 1.5) + lapina(496, -6, 130, '#2D6B47', 1.4) + lapina(504, 40, 188, '#173D29', 1.3) + ogas(452, 22, 1.2);
            return o;
        },
        spanu: function () {
            var o = '<defs><linearGradient id="s-debess" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16214D"/><stop offset=".42" stop-color="#4A2C66"/><stop offset=".7" stop-color="#B4506A"/><stop offset="1" stop-color="#F2A65A"/></linearGradient>' +
                '<radialGradient id="s-mirdz"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".95"/><stop offset=".35" stop-color="#FFE29A" stop-opacity=".35"/><stop offset="1" stop-color="#FFE29A" stop-opacity="0"/></radialGradient>' +
                '<linearGradient id="s-stars" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></linearGradient></defs>';
            o += '<rect width="500" height="300" fill="url(#s-debess)"/>' + zvaigznes(40, 150, '#FFF6D8', 11);
            o += '<circle cx="326" cy="64" r="58" fill="url(#s-mirdz)" class="kt-pulse"/><path d="M324.6 70L326 210 327.4 70z" fill="url(#s-stars)"/>';
            o += '<polygon points="' + zvaigzne(326, 64, 20, 4.5, 4) + '" fill="#FFF6D8"/><polygon points="' + zvaigzne(326, 64, 11, 3, 4) + '" transform="rotate(45 326 64)" fill="#FFE29A"/>';
            o += '<path d="M0 214Q90 170 190 196T380 184 500 200V300H0z" fill="#6E3157" opacity=".75"/>';
            o += '<path d="M0 236Q120 196 250 208T500 220V300H0z" fill="#3B1E3B"/>';
            // Balts ciemats
            var m = [[150, 214, 30, 22], [178, 206, 26, 26], [205, 210, 34, 20], [236, 200, 22, 30], [262, 206, 30, 24], [292, 210, 26, 20], [316, 214, 32, 18], [128, 222, 26, 16], [344, 220, 26, 16]];
            m.forEach(function (h) {
                o += '<rect x="' + h[0] + '" y="' + (h[1] - h[3]) + '" width="' + h[2] + '" height="' + (h[3] + 14) + '" fill="#F3ECE4"/>';
                o += '<path d="M' + (h[0] - 2) + ' ' + (h[1] - h[3]) + 'h' + (h[2] + 4) + 'l-4 -6h' + (-h[2] + 4) + 'z" fill="#B8472F"/>';
                o += '<rect x="' + (h[0] + h[2] * .3) + '" y="' + (h[1] - h[3] + 8) + '" width="5" height="7" rx="2.5" fill="#FFC861"/>';
            });
            o += '<rect x="240" y="150" width="14" height="52" fill="#F3ECE4"/><path d="M238 150h18l-9-14z" fill="#B8472F"/><rect x="244" y="158" width="6" height="9" rx="3" fill="#3B1E3B"/><circle cx="247" cy="132" r="2" fill="#FFF6D8"/>';
            o += '<path d="M0 262Q250 238 500 262V300H0z" fill="#21122A"/>';
            // Palma
            o += '<path d="M78 300Q80 240 98 186" stroke="#21122A" stroke-width="7" fill="none" stroke-linecap="round"/>';
            [[-60, 30], [-25, 40], [10, 42], [45, 34], [80, 26], [-95, 24]].forEach(function (p) {
                o += '<path transform="translate(98 186) rotate(' + p[0] + ')" d="M0 0Q' + p[1] * .5 + ' -18 ' + p[1] + ' 4Q' + p[1] * .5 + ' -8 0 0z" fill="#21122A" stroke="#21122A" stroke-width="3" stroke-linejoin="round"/>';
            });
            o += '<path d="M430 300Q432 260 446 228" stroke="#21122A" stroke-width="5" fill="none" stroke-linecap="round"/>';
            [[-70, 22], [-30, 28], [10, 30], [50, 24], [100, 20]].forEach(function (p) {
                o += '<path transform="translate(446 228) rotate(' + p[0] + ')" d="M0 0Q' + p[1] * .5 + ' -14 ' + p[1] + ' 3Q' + p[1] * .5 + ' -6 0 0z" fill="#21122A" stroke="#21122A" stroke-width="2.5" stroke-linejoin="round"/>';
            });
            return o;
        },
        anglu: function () {
            var o = '<defs><radialGradient id="a-fons" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="#FBF6EC"/><stop offset="1" stop-color="#EADFCB"/></radialGradient></defs>';
            o += '<rect width="500" height="300" fill="url(#a-fons)"/>';
            rnd.reset(23);
            for (var i = 0; i < 26; i++) {
                var x = rnd.n() * 500, y = rnd.n() * 300;
                if (Math.abs(x - 250) < 120) continue;
                o += '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + (.5 + rnd.n() * .6).toFixed(2) + ')" stroke="#CDBFA5" stroke-width="1.6" stroke-linecap="round"><path d="M0-8V8M-7-4 7 4M-7 4 7-4"/></g>';
            }
            // Vainags
            var cx = 250, cy = 148, R = 96, krasas = ['#173A26', '#1F4D32', '#2E6B45', '#245A3B'];
            for (var k = 0; k < 2; k++) {
                for (var j = 0; j < 40; j++) {
                    var a = (j / 40) * Math.PI * 2 + k * .08, rr = R + (k ? 10 : -10) + (j % 3 - 1) * 4;
                    var lx = cx + rr * Math.cos(a), ly = cy + rr * Math.sin(a);
                    var rot = a * 180 / Math.PI + 90 + (j % 2 ? 35 : -35) + (k ? 180 : 0);
                    o += lapina(lx.toFixed(1), ly.toFixed(1), rot.toFixed(0), krasas[(j + k) % 4], .85);
                }
            }
            for (var b = 0; b < 8; b++) {
                var ab = b / 8 * Math.PI * 2 + .3;
                if (Math.abs(ab - Math.PI / 2) < .5) continue;
                o += ogas((cx + R * Math.cos(ab)).toFixed(1), (cy + R * Math.sin(ab)).toFixed(1), 1);
            }
            // Sarkanā lenta
            o += '<g transform="translate(250 248)"><path d="M-6 0C-30-22-52-14-46 2-40 16-18 10-6 0z" fill="#A4161A"/><path d="M6 0C30-22 52-14 46 2 40 16 18 10 6 0z" fill="#A4161A"/>' +
                '<path d="M-4 4L-20 46-11 41-6 50 2 8z" fill="#8A1015"/><path d="M4 4L20 46 11 41 6 50-2 8z" fill="#8A1015"/><rect x="-9" y="-8" width="18" height="16" rx="5" fill="#C1272D"/></g>';
            // Sarkanrīklīte uz zariņa
            o += '<path d="M196 184Q250 176 312 186" stroke="#5B3B22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M200 181Q250 172 308 182" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
            o += '<path d="M276 148L312 126 306 140 316 138z" fill="#4F3622"/>';
            o += '<ellipse cx="252" cy="150" rx="32" ry="27" fill="#6B4A2F"/><ellipse cx="248" cy="168" rx="18" ry="9" fill="#EFE3CF"/>';
            o += '<ellipse cx="238" cy="148" rx="21" ry="19" fill="#D2522B"/><ellipse cx="266" cy="146" rx="19" ry="12" transform="rotate(-18 266 146)" fill="#4F3622"/>';
            o += '<circle cx="232" cy="124" r="17" fill="#6B4A2F"/><path d="M216 128a14 14 0 0 0 26 6c-6 4-18 4-26-6z" fill="#D2522B"/><circle cx="224" cy="127" r="11" fill="#D2522B"/>';
            o += '<circle cx="226" cy="119" r="2.8" fill="#16110C"/><circle cx="225.2" cy="118.2" r=".9" fill="#fff"/><path d="M215 122l-8 2 8 2.5z" fill="#3A2A1C"/>';
            o += '<path d="M244 176v8M256 176v8" stroke="#3A2A1C" stroke-width="2" stroke-linecap="round"/>';
            return o;
        },
        ziemelblazma: function () {
            var o = '<defs><linearGradient id="z-debess" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020915"/><stop offset=".55" stop-color="#071C33"/><stop offset="1" stop-color="#103A4C"/></linearGradient>' +
                '<linearGradient id="z-a1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5CF2A8" stop-opacity="0"/><stop offset=".3" stop-color="#5CF2A8"/><stop offset=".7" stop-color="#2FD6C9"/><stop offset="1" stop-color="#2FD6C9" stop-opacity="0"/></linearGradient>' +
                '<linearGradient id="z-a2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A47BFF" stop-opacity="0"/><stop offset=".4" stop-color="#A47BFF"/><stop offset=".8" stop-color="#5CF2A8"/><stop offset="1" stop-color="#5CF2A8" stop-opacity="0"/></linearGradient>' +
                '<filter id="z-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>' +
                '<radialGradient id="z-logs"><stop offset="0" stop-color="#FFD27A" stop-opacity=".8"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient></defs>';
            o += '<rect width="500" height="300" fill="url(#z-debess)"/>' + zvaigznes(70, 200, '#E8F4FF', 5);
            o += '<g filter="url(#z-blur)" style="mix-blend-mode:screen">' +
                '<path class="kt-blazma kt-blazma--1" d="M-30 130C60 40 150 170 250 86S430 40 530 110" stroke="url(#z-a1)" stroke-width="46" fill="none" opacity=".75"/>' +
                '<path class="kt-blazma kt-blazma--2" d="M-30 92C90 150 170 30 290 70S450 150 530 60" stroke="url(#z-a2)" stroke-width="30" fill="none" opacity=".55"/>' +
                '<path class="kt-blazma kt-blazma--3" d="M-30 150C100 100 200 140 300 120S440 80 530 140" stroke="url(#z-a1)" stroke-width="18" fill="none" opacity=".6"/></g>';
            o += '<path class="kt-blazma kt-blazma--1" d="M-30 130C60 40 150 170 250 86S430 40 530 110" stroke="#B9FFE0" stroke-width="1.5" fill="none" opacity=".45"/>';
            o += '<path d="M0 214L54 176 96 198 160 146 226 196 282 166 338 192 410 150 466 184 500 172V300H0z" fill="#0B2334"/>';
            o += '<path d="M160 146l14 12-8-2-6 6-5-5-9 4zM410 150l13 11-7-1-6 5-6-4-8 3z" fill="#B7CCDA" opacity=".7"/>';
            o += '<path d="M0 246Q140 214 300 236T500 230V300H0z" fill="#2B4F68"/><path d="M0 246Q140 214 300 236T500 230" stroke="#8FB3CC" stroke-width="1.5" fill="none" opacity=".6"/><path d="M0 270Q220 248 500 268V300H0z" fill="#1A3850"/>';
            // Sarkanā mājiņa (pabīdīta uz centru)
            o += '<g transform="translate(-44 0)"><circle cx="352" cy="226" r="26" fill="url(#z-logs)" class="kt-pulse"/>';
            o += '<rect x="330" y="214" width="46" height="26" fill="#A3262A"/><rect x="364" y="194" width="7" height="14" fill="#7E1D21"/><path d="M324 216L353 194 382 216z" fill="#F1F5F8"/><path d="M324 216h58v3h-58z" fill="#7E1D21"/>';
            o += '<rect x="340" y="222" width="10" height="9" fill="#FFD27A"/><rect x="358" y="222" width="8" height="18" fill="#4E1013"/><path d="M345 222v9M340 226.5h10" stroke="#A3262A" stroke-width="1"/></g>';
            o += egle(60, 252, 70, '#06141F', '#DDE8F0') + egle(92, 258, 52, '#06141F', '#DDE8F0') + egle(30, 262, 46, '#06141F', '#DDE8F0');
            o += egle(430, 256, 64, '#06141F', '#DDE8F0') + egle(462, 262, 46, '#06141F', '#DDE8F0') + egle(206, 248, 34, '#06141F', '#DDE8F0') + egle(186, 254, 26, '#06141F', '#DDE8F0');
            return o;
        },
        skandi: function () {
            var o = '<defs><pattern id="sk-p" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.2" fill="#E6D9CC"/></pattern>' +
                '<clipPath id="sk-sirds"><path d="M36 36V0A18 18 0 0 0 0 0 18 18 0 0 0 0 36z"/></clipPath></defs>';
            o += '<rect width="500" height="300" fill="#F7F2EA"/><rect width="500" height="300" fill="url(#sk-p)"/>';
            // Austas sirsniņas (dāņu)
            function sirds(x, y, s) {
                var ty = y - 40 * s;
                var g = '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + ty + '" stroke="#C8102E" stroke-width="1.2"/>';
                g += '<g transform="translate(' + x + ' ' + ty + ') scale(' + s + ') rotate(45)"><g clip-path="url(#sk-sirds)"><rect x="-20" y="-20" width="80" height="80" fill="#FFFDF8"/>';
                for (var a = 0; a < 6; a++) for (var b = 0; b < 6; b++) if ((a + b) % 2) g += '<rect x="' + (-18 + a * 9) + '" y="' + (-18 + b * 9) + '" width="9" height="9" fill="#C8102E"/>';
                g += '</g><path d="M36 36V0A18 18 0 0 0 0 0 18 18 0 0 0 0 36z" fill="none" stroke="#C8102E" stroke-width="1.6"/></g>';
                return g;
            }
            o += sirds(150, 80, 1) + sirds(354, 76, .9);
            // Ziemeļu zvaigznes
            [[214, 54, 11], [292, 66, 10], [60, 220, 9], [445, 225, 10], [252, 30, 8], [80, 70, 12], [424, 60, 12]].forEach(function (z, i) {
                o += '<line x1="' + z[0] + '" y1="0" x2="' + z[0] + '" y2="' + (z[1] - z[2]) + '" stroke="#C8102E" stroke-width="1" opacity="' + (z[1] > 100 ? 0 : 1) + '"/>';
                o += '<polygon points="' + zvaigzne(z[0], z[1], z[2], z[2] * .42, 8) + '" fill="#C8102E" class="kt-sup" style="animation-delay:' + i * .7 + 's"/><circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + z[2] * .2 + '" fill="#F7F2EA"/>';
            });
            // Dalarnas zirdziņš
            o += '<ellipse cx="258" cy="268" rx="96" ry="8" fill="#E3D6C6"/>';
            o += '<g transform="translate(148 82) scale(1.13)">' +
                '<path d="M184 66q16 8 12 42-6-10-12-14z" fill="#9E0C24"/>' +
                '<path d="M30 70L55 45 62 23 72 42 88 48Q100 62 120 64H168Q184 66 186 84V94H178V158H158L155 112H106L102 158H82L84 104Q70 96 66 84L50 86Q34 90 30 80z" fill="#C8102E"/>' +
                '<path d="M62 26L72 42 88 48Q96 58 106 62" stroke="#FFFDF8" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 6"/>' +
                '<path d="M106 64Q140 52 168 66Q160 96 136 98Q110 96 106 64z" fill="#1F6B4F"/><path d="M110 68Q138 58 164 70Q156 90 136 92Q114 90 110 68z" fill="none" stroke="#F2C14E" stroke-width="2.4"/>' +
                '<path d="M120 76q6 8 0 14M132 74q6 9 0 18M144 76q6 8 0 14" stroke="#FFFDF8" stroke-width="2" fill="none" stroke-linecap="round"/>' +
                '<path d="M86 60q10 6 14 18" stroke="#F2C14E" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
                '<circle cx="60" cy="52" r="3" fill="#FFFDF8"/><circle cx="60" cy="52" r="1.4" fill="#2B1A12"/>' +
                '<path d="M40 74q6 4 12 2" stroke="#FFFDF8" stroke-width="2" fill="none" stroke-linecap="round"/>' +
                '<path d="M84 104q20 6 50 6t44-8" stroke="#FFFDF8" stroke-width="2.2" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/></g>';
            return o;
        },
        latvju: function () {
            var o = '<defs><linearGradient id="l-debess" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081629"/><stop offset=".5" stop-color="#1B375C"/><stop offset="1" stop-color="#5D7DA6"/></linearGradient>' +
                '<radialGradient id="l-mirdz"><stop offset="0" stop-color="#FFF1CC" stop-opacity=".85"/><stop offset=".4" stop-color="#F2C46A" stop-opacity=".25"/><stop offset="1" stop-color="#F2C46A" stop-opacity="0"/></radialGradient></defs>';
            o += '<rect width="500" height="300" fill="url(#l-debess)"/>' + zvaigznes(55, 190, '#F3EDE2', 9);
            // Auseklis — {8/3} zvaigžņu daudzstūris
            var p = [];
            for (var i = 0; i < 8; i++) { var a = (i * 3 % 8) * Math.PI / 4 - Math.PI / 2; p.push((250 + 34 * Math.cos(a)).toFixed(1) + ',' + (78 + 34 * Math.sin(a)).toFixed(1)); }
            o += '<circle cx="250" cy="78" r="80" fill="url(#l-mirdz)" class="kt-pulse"/>';
            o += '<polygon points="' + p.join(' ') + '" fill="none" stroke="#F6E3B0" stroke-width="4.5" stroke-linejoin="miter"/>';
            o += '<polygon points="' + p.join(' ') + '" fill="none" stroke="#FFF8E6" stroke-width="1.4" stroke-linejoin="miter"/>';
            // Sniegots mežs (3 plāni)
            o += '<path d="M0 214Q120 196 250 206T500 200V300H0z" fill="#2A4A70"/>';
            rnd.reset(31);
            for (var x = -10; x < 520; x += 22) o += egle(x + rnd.n() * 8, 214 + rnd.n() * 6, 40 + rnd.n() * 18, '#1A3352', '#9DB4CE');
            o += '<path d="M0 236Q160 218 320 232T500 226V300H0z" fill="#D9E4EF"/>';
            rnd.reset(77);
            [[18, 262, 82], [64, 252, 60], [104, 266, 48], [392, 258, 70], [438, 250, 88], [480, 266, 56]].forEach(function (t) { o += egle(t[0], t[1], t[2], '#0C1E33', '#EEF3F8'); });
            o += '<path d="M0 270Q250 254 500 272V300H0z" fill="#F3F6FA"/>';
            return o;
        }
    };

    var TEMAS = {
        klasika: { valoda: 'visas', teksts: 'Lai šie svētki atnes siltumu, gaismu un mierīgus vakarus kopā ar tuvajiem. Paldies, ka esi!' },
        spanu: { valoda: 'es', teksts: 'Lai tavs jaunais gads ir saulains kā Andalūzija un salds kā turons! Uz tikšanos nākamajā piedzīvojumā.' },
        anglu: { valoda: 'en', teksts: 'Lai Ziemassvētki ir mājīgi — ar karstu tēju, krekeriem un labiem cilvēkiem visapkārt!' },
        ziemelblazma: { valoda: 'nb', teksts: 'Lai pat garākajā naktī tev pietiek gaismas — un lai debesis tev rāda brīnumus!' },
        skandi: { valoda: 'sv', teksts: 'Lai svētki ir vienkārši un mīļi: sveces, piparkūkas un mierīgs prāts.' },
        latvju: { valoda: 'lv', teksts: 'Lai Auseklis tev rāda ceļu un jaunais gads nāk ar spēku, veselību un prieku!' }
    };

    var TEMA_NOS = { klasika: 'Klasiskā', spanu: 'Spāņu', anglu: 'Angļu', ziemelblazma: 'Ziemeļblāzma', skandi: 'Skandināvu', latvju: 'Latviešu ziema' };
    // SVG ar unikāliem id (vairākas ainavas vienā lapā — sīktēli + kartīte)
    function ainavasSvg(tema, pref) {
        var x = AINAS[tema]();
        if (pref) x = x.replace(/id="/g, 'id="' + pref).replace(/url\(#/g, 'url(#' + pref);
        return '<svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + x + '</svg>';
    }

    // ---------- Sniegs ----------
    function sniegs(ieslegts) {
        sniegsEl.textContent = '';
        if (!ieslegts || mazaKustiba) return;
        for (var i = 0; i < 46; i++) {
            var s = document.createElement('i');
            var izm = 2 + Math.random() * 4;
            s.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;width:' + izm.toFixed(1) + 'px;height:' + izm.toFixed(1) + 'px;opacity:' + (.45 + Math.random() * .5).toFixed(2) +
                ';animation-duration:' + (7 + Math.random() * 9).toFixed(1) + 's,' + (2.5 + Math.random() * 3).toFixed(1) + 's;animation-delay:-' + (Math.random() * 14).toFixed(1) + 's,-' + (Math.random() * 3).toFixed(1) + 's';
            sniegsEl.appendChild(s);
        }
    }

    // ---------- Stāvoklis ----------
    function tirs(s, max) { return String(s || '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max || 40); }
    var st = { tema: 'klasika', valoda: '', kam: '', teksts: '', no: '', sniegs: true, forma: 'v' };
    var p = new URLSearchParams(location.search);
    if (TEMAS[p.get('tema')]) st.tema = p.get('tema');
    st.valoda = (SV[p.get('valoda')] || p.get('valoda') === 'visas') ? p.get('valoda') : TEMAS[st.tema].valoda;
    st.kam = tirs(p.get('kam')); st.no = tirs(p.get('no')); st.teksts = tirs(p.get('teksts'), 280);
    st.sniegs = p.get('sniegs') !== '0';
    st.forma = p.get('forma') === 'h' ? 'h' : 'v';
    var sanemejs = p.has('kam') || p.has('no') || p.has('teksts') || p.has('tema');
    var zimetaTema = null;

    // Teksts vienmēr ietilpst pastkartē (10×15): ja nē, burti tiek samazināti
    var saturs = kartite.querySelector('.adv-kt-saturs');
    function ietilpinat() {
        var k = 1;
        kartite.style.setProperty('--kt-k', k);
        function parpludis() {
            if (saturs.scrollHeight > saturs.clientHeight + 1) return true;
            var g = saturs.querySelector('.adv-kt-galvenais');
            return !!(g && g.scrollWidth > g.clientWidth + 1);
        }
        while (k > .4 && parpludis()) {
            k -= .04;
            kartite.style.setProperty('--kt-k', k.toFixed(2));
        }
    }

    function radit() {
        if (zimetaTema !== st.tema) {
            aina.innerHTML = ainavasSvg(st.tema);
            zimetaTema = st.tema;
        }
        kartite.className = 'adv-kartite adv-kartite--' + st.tema + ' adv-kartite--' + (st.forma === 'h' ? 'horizontala' : 'vertikala') +
            (kartite.classList.contains('adv-kartite--paradas') ? ' adv-kartite--paradas' : '');
        sniegs(st.sniegs);
        sveiciensEl.textContent = '';
        if (st.valoda === 'visas') {
            sveiciensEl.className = 'adv-kt-sveiciens adv-kt-sveiciens--visas';
            var ul = document.createElement('ul');
            VISAS.forEach(function (v) {
                var li = document.createElement('li'), b = document.createElement('b'), sp = document.createElement('span');
                li.lang = v[0]; b.textContent = SV[v[0]].v + (v[0] === 'es' ? '' : '!'); sp.textContent = v[1];
                li.appendChild(b); li.appendChild(sp); ul.appendChild(li);
            });
            var h = document.createElement('p'); h.className = 'adv-kt-galvenais'; h.textContent = 'Priecīgus svētkus!';
            sveiciensEl.appendChild(h); sveiciensEl.appendChild(ul);
        } else {
            var s = SV[st.valoda];
            sveiciensEl.className = 'adv-kt-sveiciens';
            var g = document.createElement('p'); g.className = 'adv-kt-galvenais'; g.lang = s.lang; g.textContent = s.v;
            var a = document.createElement('p'); a.className = 'adv-kt-apaks'; a.lang = s.lang; a.textContent = s.a;
            sveiciensEl.appendChild(g); sveiciensEl.appendChild(a);
            if (s.tr) { var t = document.createElement('p'); t.className = 'adv-kt-tulk'; t.textContent = s.tr; sveiciensEl.appendChild(t); }
        }
        kamEl.textContent = st.kam ? st.kam + ',' : 'Mīļais draugs,';
        tekstsEl.textContent = st.teksts || TEMAS[st.tema].teksts;
        noEl.textContent = st.no ? '— ' + st.no : '';
        noEl.hidden = !st.no;
        ietilpinat();
    }
    window.addEventListener('resize', ietilpinat);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ietilpinat);

    // ---------- Stilu sīktēli: īsta ainava + sveiciens stila fontā ----------
    [].forEach.call(f.querySelectorAll('.adv-kt-stils'), function (l) {
        var t = l.querySelector('input').value, sv = SV[TEMAS[t].valoda] || { v: 'Priecīgus svētkus!' };
        var box = l.querySelector('.adv-kt-stils-paraugs');
        box.className = 'adv-kt-stils-paraugs adv-kartite--' + t;
        box.innerHTML = '<span class="adv-kt-mini-aina">' + ainavasSvg(t, 'm-' + t + '-') + '</span><span class="adv-kt-josla"></span><b class="adv-kt-mini-sv">' + sv.v + '</b>';
    });

    // ---------- Forma ----------
    var skaititajs = f.querySelector('[data-kt-skaits]');
    function aizpilditFormu() {
        var r = f.querySelector('input[name="tema"][value="' + st.tema + '"]');
        if (r) r.checked = true;
        var fr = f.querySelector('input[name="forma"][value="' + st.forma + '"]');
        if (fr) fr.checked = true;
        f.valoda.value = st.valoda;
        f.kam.value = st.kam; f.no.value = st.no; f.teksts.value = st.teksts;
        f.teksts.placeholder = TEMAS[st.tema].teksts;
        f.sniegs.checked = st.sniegs;
        skaititajs.textContent = f.teksts.value.length + ' / 280';
    }
    f.addEventListener('change', function (e) {
        if (e.target.name === 'tema') {
            st.tema = e.target.value;
            st.valoda = TEMAS[st.tema].valoda;
            f.valoda.value = st.valoda;
            f.teksts.placeholder = TEMAS[st.tema].teksts;
        }
        if (e.target.name === 'forma') st.forma = e.target.value;
        if (e.target.name === 'valoda') st.valoda = f.valoda.value;
        if (e.target.name === 'sniegs') st.sniegs = f.sniegs.checked;
        if (e.target.name !== 'epasts') radit();
    });
    f.addEventListener('input', function (e) {
        if (e.target.name === 'kam') st.kam = tirs(f.kam.value);
        if (e.target.name === 'no') st.no = tirs(f.no.value);
        if (e.target.name === 'teksts') { st.teksts = tirs(f.teksts.value, 280); skaititajs.textContent = f.teksts.value.length + ' / 280'; }
        if (e.target.name === 'kam' || e.target.name === 'no' || e.target.name === 'teksts') radit();
    });

    function parametri() {
        var q = new URLSearchParams();
        q.set('tema', st.tema);
        if (st.valoda !== TEMAS[st.tema].valoda) q.set('valoda', st.valoda);
        if (st.forma === 'h') q.set('forma', 'h');
        if (st.kam) q.set('kam', st.kam);
        if (st.teksts) q.set('teksts', st.teksts);
        if (st.no) q.set('no', st.no);
        if (!st.sniegs) q.set('sniegs', '0');
        return q;
    }
    function saite() { return location.origin + location.pathname + '?' + parametri(); }
    var out = document.querySelector('[data-kartite-saite]');
    f.addEventListener('submit', function (e) {
        e.preventDefault();
        var url = saite();
        out.textContent = url;
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { out.textContent = 'Nokopēts! ' + url; }, function () {});
    });
    var dal = f.querySelector('[data-kt-dalities]');
    if (navigator.share) {
        dal.hidden = false;
        dal.addEventListener('click', function () {
            navigator.share({ title: 'Svētku kartīte', text: st.kam ? st.kam + ', tev ir svētku kartīte!' : 'Tev ir svētku kartīte!', url: saite() }).catch(function () {});
        });
    }
    f.querySelector('[data-kt-skatit]').addEventListener('click', function () { window.open(saite(), '_blank', 'noopener'); });

    // ---------- Nosūtīt pa e-pastu (tikai ienākušiem; serveris ierobežo skaitu) ----------
    var epBloks = f.querySelector('[data-kt-epasts]');
    var epPoga = f.querySelector('[data-kt-sutit]');
    var epZina = f.querySelector('[data-kt-epasts-zina]');
    function epastaStavoklis(me) {
        var ir = !!(me && me.user);
        epBloks.querySelector('[data-kt-ep-lauki]').hidden = !ir;
        var ien = epBloks.querySelector('[data-kt-ep-ienakt]');
        ien.hidden = ir;
    }
    // Ienākšanas saite saglabā pašreizējo kartīti (atgriežoties forma ir aizpildīta)
    var ienSaite = epBloks.querySelector('[data-kt-ep-ienakt] a');
    ienSaite.addEventListener('click', function () {
        if (window.LIB && LIB.signInUrl) ienSaite.href = LIB.signInUrl(location.pathname + '?' + parametri() + '&labot=1');
    });
    epastaStavoklis(window.LIB && LIB.me);
    document.addEventListener('lib:me', function (e) { epastaStavoklis(e.detail); });
    epPoga.addEventListener('click', function () {
        var adr = f.epasts.value.trim();
        if (!f.epasts.checkValidity() || !adr) { f.epasts.reportValidity(); return; }
        var dati = { epasts: adr, tema: st.tema, valoda: st.valoda, forma: st.forma, kam: st.kam, teksts: st.teksts, no: st.no, sniegs: st.sniegs, kopija: f.kopija.checked };
        epPoga.disabled = true; epZina.textContent = 'Sūtām…'; epZina.className = 'adv-kt-ep-zina';
        LIB.api('POST', '/api/advente/kartite', dati).then(function (d) {
            epZina.textContent = 'Kartīte nosūtīta uz ' + adr + '!' + (d.atlikusas !== undefined ? ' Šodien vēl vari nosūtīt ' + d.atlikusas + '.' : '');
            epZina.className = 'adv-kt-ep-zina adv-kt-ep-zina--ok';
            f.epasts.value = '';
        }).catch(function (err) {
            epZina.textContent = err.message || 'Neizdevās nosūtīt';
            epZina.className = 'adv-kt-ep-zina adv-kt-ep-zina--kluda';
        }).then(function () { epPoga.disabled = false; });
    });

    // ---------- Saņēmēja skats ----------
    var veidot = document.querySelector('[data-kt-veidot]');
    function sanemejaSkats(ieslegt) {
        lapa.classList.toggle('adv-kt-sanemejs', ieslegt);
        f.hidden = ieslegt;
        veidot.parentNode.hidden = !ieslegt;
        ietilpinat();
    }
    veidot.addEventListener('click', function () {
        sanemejaSkats(false);
        if (history.replaceState) history.replaceState(null, '', location.pathname);
        f.querySelector('input[name="tema"]:checked').focus();
    });

    aizpilditFormu();
    radit();
    sanemejaSkats(sanemejs && !p.has('labot'));
    requestAnimationFrame(function () { kartite.classList.add('adv-kartite--paradas'); });
})();
