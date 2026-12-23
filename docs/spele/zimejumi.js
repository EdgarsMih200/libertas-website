/* Spēles pikseļu zīmējumi. Zīmē ar vienkāršām formām mazā režģī, tad automātiska silti brūna kontūra (kā Empanadillo).
   ZIMEJUMI.<id>(kadrs) atgriež režģi; ZIMEJUMI.audekls(rezgis, peleks) -> <canvas>. */
(function (root) {
    'use strict';
    var O = '#4A2810', W = '#FFFDF8', K = '#2A1A10';

    function Z(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill(null); }
    Z.prototype = {
        p: function (x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; },
        c: function (x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : null; },
        r: function (x, y, w, h, c) { for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) this.p(x + i, y + j, c); return this; },
        // elipse; virs = krāsot tikai virs šīs krāsas (true = virs jebkuras jau krāsotas vietas)
        e: function (cx, cy, rx, ry, c, virs) {
            for (var y = Math.floor(cy - ry); y <= cy + ry; y++) for (var x = Math.floor(cx - rx); x <= cx + rx; x++) {
                var a = (x + .5 - cx) / rx, b = (y + .5 - cy) / ry;
                if (a * a + b * b > 1) continue;
                var t = this.c(x, y);
                if (!virs || (virs === true ? t : t === virs)) this.p(x, y, c);
            }
            return this;
        },
        loks: function (cx, cy, r, c) {
            for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) {
                var d = Math.hypot(x + .5 - cx, y + .5 - cy);
                if (d <= r && d > r - 1.3) this.p(x, y, c);
            }
            return this;
        },
        l: function (x1, y1, x2, y2, c, b) {
            var n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) || 1;
            for (var i = 0; i <= n; i++) this.r(Math.round(x1 + (x2 - x1) * i / n), Math.round(y1 + (y2 - y1) * i / n), b || 1, b || 1, c);
            return this;
        },
        // daudzstūris
        t: function (pt, c) {
            for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) {
                var iek = false, px = x + .5, py = y + .5;
                for (var i = 0, j = pt.length - 1; i < pt.length; j = i++) {
                    var a = pt[i], b = pt[j];
                    if ((a[1] > py) !== (b[1] > py) && px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]) iek = !iek;
                }
                if (iek) this.p(x, y, c);
            }
            return this;
        },
        kontura: function (c) {
            var m = [], s = this;
            for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) {
                if (!s.c(x, y) && (s.c(x - 1, y) || s.c(x + 1, y) || s.c(x, y - 1) || s.c(x, y + 1))) m.push([x, y]);
            }
            m.forEach(function (q) { s.p(q[0], q[1], c || O); });
            return this;
        }
    };
    function z(w, h) { return new Z(w, h); }

    function maja(siena, enaS, jumts, durvis) {
        var s = z(74, 66), j2 = { '#C9603A': '#A84A2A', '#B8503A': '#943B2A', '#D27A3E': '#AE5F2C' }[jumts] || '#A84A2A';
        s.r(6, 26, 62, 38, siena).r(60, 26, 8, 38, enaS).r(6, 26, 62, 3, enaS).r(6, 61, 62, 3, '#D9A86C');
        s.r(52, 4, 8, 12, siena).r(57, 4, 3, 12, enaS).r(51, 3, 10, 2, j2);
        s.t([[10, 9], [64, 9], [72, 27], [2, 27]], jumts);
        for (var y = 10; y < 27; y += 4) for (var x = 0; x < 74; x++) {
            if (s.c(x, y + 2) === jumts) s.p(x, y + 2, j2);
            if ((x + (y % 8 ? 3 : 0)) % 6 === 0) for (var k = 0; k < 2; k++) if (s.c(x, y + k) === jumts) s.p(x, y + k, j2);
        }
        // durvis ar arku
        s.e(37, 45, 7, 6, '#E9C48E').r(30, 45, 14, 19, '#E9C48E').e(37, 46, 5, 5, durvis).r(32, 46, 10, 18, durvis);
        s.r(37, 43, 1, 21, O).p(39, 54, '#F2C46A').p(35, 54, '#F2C46A');
        [[12, 36], [50, 36]].forEach(function (l) {
            s.r(l[0], l[1], 12, 13, durvis).r(l[0] + 3, l[1] + 1, 6, 11, '#7FB8C4').r(l[0] + 3, l[1] + 1, 3, 4, '#CDE9EA')
                .r(l[0] + 6, l[1] + 1, 1, 11, W).r(l[0] + 3, l[1] + 6, 6, 1, W);
            s.r(l[0] - 1, l[1] + 13, 14, 3, '#A8652A');
            for (var i = 0; i < 12; i += 2) s.p(l[0] + i, l[1] + 12, i % 4 ? '#E8796B' : '#5F9A4C').p(l[0] + i + 1, l[1] + 12, '#5F9A4C').p(l[0] + i, l[1] + 11, i % 4 ? '#5F9A4C' : '#D6453A');
        });
        return s.kontura();
    }

    function koks(a, b, c) {
        var s = z(44, 54);
        s.r(19, 34, 7, 18, '#8A5020').r(23, 34, 3, 18, '#6E3F27').r(17, 50, 11, 2, '#8A5020');
        s.e(22, 22, 14, 15, a).e(12, 25, 10, 9, a).e(32, 26, 10, 9, a).e(22, 12, 10, 9, a);
        s.e(27, 33, 14, 5, b, a).e(37, 27, 5, 9, b, a).e(13, 32, 8, 3, b, a);
        s.e(18, 11, 6, 4, c, a).e(9, 22, 4, 3, c, a).e(26, 20, 5, 3, c, a);
        [[14, 17], [30, 13], [20, 27], [33, 22], [8, 28], [26, 29], [16, 21]].forEach(function (q) { s.r(q[0], q[1], 3, 1, b).p(q[0] + 1, q[1] + 1, b); });
        return s.kontura();
    }

    var S = {
        fuente: function (k) {
            var s = z(58, 54), t1 = '#E0B48A', t2 = '#C48E62', t3 = '#F4D9B6', u = '#5BBCC6', u2 = '#A9E3E2';
            s.e(29, 40, 27, 12, t2).e(29, 37, 27, 11.5, t1).e(29, 36, 27, 11, t3).e(29, 36.5, 24, 9, '#2F8FA3').e(29, 37.5, 23, 8, u);
            s.r(26, 18, 6, 21, t1).r(30, 18, 2, 21, t2).r(24, 36, 10, 3, t2);
            s.e(29, 19, 13, 5, t2).e(29, 17, 13, 4.5, t1).e(29, 16, 11, 3, u);
            s.r(28, 6, 3, 10, t1).r(28, 5, 3, 2, t3);
            // ūdens
            [[17, 19], [40, 19]].forEach(function (q, n) { for (var y = q[1]; y < 38; y++) s.p(q[0] + (n ? 1 : -1) * (y > 26 ? 1 : 0), y, (y + k) % 3 ? u2 : W); });
            [[25, 8], [33, 8]].forEach(function (q, n) { for (var y = q[1]; y < 16; y++) s.p(q[0] + (n ? 1 : -1) * (y > 11 ? 1 : 0), y, (y + k) % 3 ? u2 : W); });
            s.p(27, 5, u2).p(31, 5, u2).p(26, 6, u2).p(32, 6, u2);
            s.r(12 + k, 35, 5, 1, u2).r(37 - k, 41, 7, 1, u2).r(22, 42 + k % 2, 4, 1, u2).r(43, 35, 4, 1, W).r(14, 39, 3, 1, W);
            return s.kontura();
        },
        casa: function () { return maja('#FBEBD0', '#E8CDA2', '#C9603A', '#2F7F8F'); },
        banco: function () {
            var s = z(38, 25), m = '#C9803A', h = '#E3A257', t = '#2F5F55';
            s.r(4, 5, 3, 18, t).r(31, 5, 3, 18, t);
            [3, 7].forEach(function (y) { s.r(2, y, 34, 3, m).r(2, y, 34, 1, h); });
            s.r(1, 13, 36, 4, m).r(1, 13, 36, 1, h).r(1, 16, 36, 1, '#9A5A28');
            return s.kontura();
        },
        gato: function (k) {
            var s = z(26, 27), a = '#EB9440', b = '#C46A25', c = '#FBE3C0';
            // aste
            if (k % 2) s.l(18, 22, 22, 18, a, 2).l(22, 18, 22, 13, a, 2); else s.l(18, 22, 22, 20, a, 2).l(22, 20, 23, 15, a, 2);
            s.e(12, 20, 7, 6, a).e(12, 21, 3.5, 5, c).r(7, 23, 4, 3, c).r(13, 23, 4, 3, c);
            s.t([[4, 2], [10, 7], [4, 11]], a).t([[20, 2], [20, 11], [14, 7]], a).p(5, 5, '#E8796B').p(5, 6, '#E8796B').p(18, 5, '#E8796B').p(18, 6, '#E8796B');
            s.e(12, 10.5, 8.5, 6.5, a).e(12, 13.5, 4, 2.6, c);
            s.r(11, 4, 2, 3, b).r(8, 5, 1, 2, b).r(15, 5, 1, 2, b).r(4, 10, 2, 1, b).r(18, 10, 2, 1, b);
            s.r(7, 9, 2, 3, K).p(7, 9, W).r(15, 9, 2, 3, K).p(15, 9, W).r(11, 12, 2, 1, '#D6453A').p(10, 13, O).p(13, 13, O).p(11, 14, O).p(12, 14, O);
            return s.kontura();
        },
        bicicleta: function () {
            var s = z(42, 30), a = '#D6453A', r = '#3A2A22';
            s.loks(10, 20, 8.5, r).loks(31, 20, 8.5, r);
            [[10, 20], [31, 20]].forEach(function (q) {
                s.l(q[0], q[1] - 6, q[0], q[1] + 5, '#E9C48E').l(q[0] - 6, q[1], q[0] + 5, q[1], '#E9C48E').r(q[0] - 1, q[1] - 1, 2, 2, r);
            });
            s.l(9, 19, 15, 10, a, 2).l(15, 10, 27, 10, a, 2).l(15, 10, 19, 20, a, 2).l(19, 20, 27, 10, a, 2).l(9, 20, 19, 20, a, 2).l(26, 6, 30, 19, a, 2);
            s.r(12, 6, 7, 2, '#6E3F27').r(15, 8, 1, 3, r).l(26, 5, 31, 3, r, 2).e(19.5, 20.5, 2.5, 2.5, '#F2C46A');
            s.r(31, 5, 8, 6, '#D9A45A').r(31, 7, 8, 1, '#A8652A').r(33, 5, 1, 6, '#A8652A').r(36, 5, 1, 6, '#A8652A').r(32, 3, 3, 2, '#5F9A4C').p(35, 3, '#F2C46A').p(36, 4, '#E8796B');
            return s;
        },
        queso: function () {
            var s = z(24, 18), a = '#F7C93F', b = '#E0A326';
            s.t([[1, 9], [16, 2], [23, 8], [23, 9]], '#FCE27A').r(1, 9, 22, 7, a).r(1, 14, 22, 2, b);
            s.e(6, 12, 2, 2, b).e(14, 11.5, 2.6, 2, b).e(19.5, 13.5, 1.6, 1.6, b).e(14, 6, 2.2, 1.3, b);
            return s.kontura();
        },
        manzana: function () {
            var s = z(18, 20), a = '#D8352F', b = '#A3211F';
            s.e(6.5, 12, 5.5, 6.5, a).e(11.5, 12, 5.5, 6.5, a).e(13, 15.5, 4, 3.5, b, a).e(8, 18, 6, 1.6, b, a).r(4, 8, 2, 3, '#F79A86').p(5, 7, '#F79A86');
            s.r(8, 6, 2, 2, b).l(9, 2, 9, 6, '#6E3F27').e(12.5, 3.5, 3, 1.7, '#6BAA4A');
            return s.kontura();
        },
        naranja: function () {
            var s = z(18, 20), a = '#F58A1F', b = '#D0660F';
            s.e(9, 11.5, 7.5, 7.5, a).e(12, 15.5, 5, 3.6, b, a).e(6, 8, 2.2, 1.8, '#FFC06B');
            [[8, 13], [11, 10], [5, 14], [13, 8]].forEach(function (q) { s.p(q[0], q[1], b); });
            s.r(8, 3, 2, 2, '#6E3F27').e(12.5, 3, 3.2, 1.8, '#5F9A4C');
            return s.kontura();
        },
        pan: function () {
            var s = z(30, 17), a = '#D98F3C';
            s.e(15, 9, 14, 6.5, a).e(15, 13.5, 13, 2.5, '#A8652A', a).e(14, 5, 10, 2, '#EDB565', a);
            [6, 12, 18].forEach(function (x) { s.l(x, 9, x + 4, 5, '#FBE3A0', 2); });
            return s.kontura();
        },
        pescado: function () {
            var s = z(32, 18), a = '#3F8FB5', b = '#2B6C90';
            s.t([[22, 9], [31, 2], [28, 9], [31, 16]], b).t([[10, 5], [15, 1], [19, 5]], b);
            s.e(13, 9, 12, 6, a).e(13, 13, 10, 3, '#DCEEF0', a).e(14, 5, 8, 2, b, a);
            s.r(9, 6, 1, 6, b).r(4, 7, 2, 2, W).p(4, 8, K).p(5, 8, K).l(1, 11, 4, 11, '#E8796B');
            [[13, 8], [17, 8], [15, 10], [19, 10]].forEach(function (q) { s.p(q[0], q[1], '#A9DDE5').p(q[0] + 1, q[1] + 1, '#A9DDE5'); });
            return s.kontura();
        },
        vaca: function (k) {
            var s = z(46, 34), a = '#FFF8EC', b = '#8A4B26', e = '#E3D3BC', d = k % 2;
            s.l(41, 12, 43, 20 + d, a).r(42 + d, 20, 2, 4, b);
            [[17, 1], [22, 0], [33, 1], [38, 0]].forEach(function (q) { s.r(q[0], 22, 4, 9 + q[1], q[1] ? a : e).r(q[0], 30 + q[1], 4, 2, K); });
            s.e(29, 17, 14, 8.5, a).r(16, 11, 25, 11, a).e(28, 24, 11, 2, e, a).e(33, 25, 4, 2.5, '#F0A79A');
            s.e(24, 13, 5, 4, b, a).e(36, 17, 4.5, 5, b, a).e(28, 21, 3, 2, b, a);
            s.r(3, 7 + d, 4, 3, b).r(17, 7 + d, 4, 3, b).l(7, 6 + d, 6, 3 + d, '#E9C48E', 2).l(15, 6 + d, 16, 3 + d, '#E9C48E', 2);
            s.e(12, 12 + d, 6.5, 7.5, a).e(16, 10 + d, 3, 4, b, a).e(12, 17 + d, 6, 3.8, '#F0A79A').r(9, 17 + d, 1, 2, b).r(14, 17 + d, 1, 2, b);
            s.r(8, 10 + d, 2, 3, K).r(14, 10 + d, 2, 3, K).p(8, 10 + d, W).p(14, 10 + d, W);
            s.r(16, 20, 2, 2, '#D6453A').r(17, 21, 3, 3, '#F2C46A');
            return s.kontura();
        },
        arbol: function () { return koks('#6BAA4A', '#4A8238', '#9CCB62'); },
        gallina: function (k) {
            var s = z(26, 25), a = '#F6E3C4', b = '#D9A86C', d = k % 2 ? 3 : 0;
            s.t([[16, 9], [24, 3], [25, 13], [18, 18]], '#B8743A').t([[18, 10], [23, 6], [23, 13]], '#8A4B26');
            s.e(14, 15, 8.5, 6.5, a).e(15, 15, 5, 3.5, b).e(14, 14, 4, 2, a).e(13, 20, 6, 1.6, b, a);
            s.r(5 - (d ? 1 : 0), 6 + d, 7, 9 - d, a).e(8 - (d ? 1 : 0), 6 + d, 4, 3.6, a);
            var hx = d ? -1 : 0;
            s.r(5 + hx, 1 + d, 2, 2, '#D6453A').r(8 + hx, 0 + d, 2, 3, '#D6453A').r(3 + hx, 9 + d, 2, 3, '#D6453A').r(1 + hx, 6 + d, 3, 2, '#F2A53A').r(6 + hx, 5 + d, 2, 2, K);
            s.r(11, 21, 1, 3, '#E08A2A').r(16, 21, 1, 3, '#E08A2A').r(9, 23, 3, 1, '#E08A2A').r(14, 23, 3, 1, '#E08A2A');
            return s.kontura();
        },
        flor: function () {
            var s = z(22, 30), a = '#E4487A', b = '#B92C5C';
            s.r(10, 14, 2, 15, '#4A8238').e(6, 23, 4, 2, '#6BAA4A').e(16, 20, 4, 2, '#6BAA4A');
            [[11, 4], [17, 8], [15, 14], [7, 14], [5, 8]].forEach(function (q) { s.e(q[0], q[1], 4, 3.8, a); });
            [[11, 5], [15, 8], [14, 13], [8, 13], [7, 8]].forEach(function (q) { s.e(q[0], q[1], 1.6, 1.6, b); });
            s.e(11, 9.5, 3.4, 3.2, '#F7C93F').p(10, 8, '#FFF1B0');
            return s.kontura();
        },
        mariposa: function (k) {
            var s = z(24, 20), a = '#F0812E', p = k % 2 ? 6 : 9.5, b = '#F7C93F';
            [-1, 1].forEach(function (m) {
                s.e(12 + m * p * .62, 7, p * .55, 5.5, a).e(12 + m * p * .5, 14, p * .42, 4, '#E4487A');
                s.e(12 + m * p * .66, 6.5, p * .24, 2.2, b).e(12 + m * p * .52, 14, p * .18, 1.4, W);
            });
            s.r(11, 5, 2, 12, K).p(10, 3, K).p(9, 2, K).p(13, 3, K).p(14, 2, K).p(10, 4, K).p(13, 4, K);
            return s.kontura();
        },
        palmera: function () {
            var s = z(56, 64), i;
            for (i = 0; i < 42; i++) { var x = 25 + Math.round(6 * Math.sin(i / 42 * 1.5)); s.r(x - 2 + (i > 30 ? -1 : 0), 20 + i, i > 30 ? 6 : 5, 1, i % 5 ? '#B8783C' : '#8A5020').p(x + 2, 20 + i, '#8A5020'); }
            function lapa(dx, dy, c, c2) {
                for (var t = 0; t <= 1; t += .02) {
                    var px = 26 + dx * t, py = 18 + dy * t - 11 * Math.sin(t * 2.6), b = Math.round(4.6 * Math.sin(Math.min(1, t * 1.05) * 2.7)) + 1;
                    s.r(Math.round(px), Math.round(py), 2, b, Math.round(t * 50) % 6 < 1 ? c2 : c).p(Math.round(px), Math.round(py), '#A5D06A');
                }
            }
            lapa(-22, 20, '#4A8238', '#386A2C'); lapa(24, 20, '#4A8238', '#386A2C');
            lapa(-25, 7, '#5F9A4C', '#4A8238'); lapa(27, 7, '#5F9A4C', '#4A8238');
            lapa(-15, -5, '#6BAA4A', '#4A8238'); lapa(17, -5, '#6BAA4A', '#4A8238');
            s.e(23, 21, 2.6, 2.6, '#8A4B26').e(29, 21.5, 2.6, 2.6, '#8A4B26').e(26, 23, 2.6, 2.6, '#6E3F27').p(22, 20, '#C98F3A').p(28, 20, '#C98F3A');
            return s.kontura();
        },
        sombrilla: function () {
            var s = z(48, 48), x, y;
            s.r(23, 6, 2, 40, '#B8783C').r(24, 6, 1, 40, '#8A5020');
            for (y = 3; y < 24; y++) for (x = 1; x < 47; x++) {
                var a = (x + .5 - 24) / 23, b = (y + .5 - 23) / 19.5;
                if (a * a + b * b > 1) continue;
                var u = a / Math.sqrt(Math.max(.02, 1 - b * b)), j = Math.floor((u + 1) * 3.5);
                if (y > 21 && Math.abs((u + 1) * 3.5 - j - .5) > .32) continue;
                s.p(x, y, j % 2 ? '#FFF3DC' : (a > .45 ? '#B93428' : '#DE4B3A'));
            }
            s.r(23, 1, 2, 3, '#F2C46A').e(24, 46, 6, 1.6, '#E0BE7C');
            return s.kontura();
        },
        pelota: function () {
            var s = z(20, 20), f = ['#DE4B3A', W, '#F7C93F', W, '#3F8FB5', W];
            for (var y = 0; y < 20; y++) for (var x = 0; x < 20; x++) {
                var dx = x + .5 - 10, dy = y + .5 - 10; if (Math.hypot(dx, dy) > 8.6) continue;
                var l = Math.atan2(dy + 3, dx + 2) + Math.hypot(dx, dy) * .05 + Math.PI; s.p(x, y, f[Math.floor(l / (Math.PI * 2) * 6) % 6]);
            }
            s.e(8, 7, 1.8, 1.8, W).e(13.5, 16.5, 4, 1.8, '#C9B79C', W);
            return s.kontura();
        },
        cangrejo: function (k) {
            var s = z(32, 24), a = '#E5532F', b = '#B93A1E', d = k % 2;
            [[8, 17, 3, 21], [10, 18, 7, 22], [23, 17, 28, 21], [21, 18, 24, 22]].forEach(function (q, i) { s.l(q[0], q[1], q[2], q[3] - (i % 2 === d ? 1 : 0), b, 2); });
            s.l(8, 14, 4, 10, a, 2).l(23, 14, 27, 10, a, 2);
            [[5, -1], [27, 1]].forEach(function (q) { var y = 6 - (q[1] > 0 ? d : 0); s.e(q[0], y, 4, 4, a).r(q[0] - 1 + (q[1] < 0 ? 1 : -1), y - 4, 2, 4, null); });
            s.e(16, 15, 9.5, 6, a).e(16, 19, 8, 2.4, b, a).e(13, 11.5, 4, 1.4, '#F79A76', a);
            s.r(12, 6, 2, 4, a).r(18, 6, 2, 4, a).r(11, 4, 4, 4, W).r(17, 4, 4, 4, W).r(13, 5, 2, 2, K).r(17, 5, 2, 2, K);
            s.r(14, 16, 4, 1, O).p(13, 15, O).p(18, 15, O);
            return s.kontura();
        },
        barco: function () {
            var s = z(62, 60);
            s.r(30, 3, 2, 40, '#8A5020').t([[34, 5], [34, 36], [55, 36]], '#FFF8EC').t([[34, 26], [34, 36], [55, 36], [48, 26]], '#F2C46A').t([[28, 10], [28, 36], [12, 36]], '#F6E3C4');
            s.r(24, 1, 6, 4, '#DE4B3A').r(33, 37, 24, 2, '#A8652A');
            s.t([[2, 41], [60, 41], [52, 56], [11, 56]], '#2F7F8F').t([[2, 41], [60, 41], [58, 45], [4, 45]], '#FFF3DC').t([[8, 52], [54, 52], [52, 56], [11, 56]], '#C9402F');
            s.e(19, 49, 1.8, 1.8, '#FFF3DC').e(30, 49, 1.8, 1.8, '#FFF3DC').e(41, 49, 1.8, 1.8, '#FFF3DC');
            return s.kontura();
        },
        // ---- mājas ----
        cama: function () {
            var s = z(46, 58), a = '#3F8FB5', b = '#2B6C90';
            s.r(2, 2, 42, 14, '#B8783C').r(2, 2, 42, 3, '#D99A55').r(3, 14, 40, 40, '#FFF8EC');
            s.e(23, 17, 14, 5, '#FFFDF8').e(23, 19, 13, 3, '#E8DCC8', '#FFFDF8').r(3, 24, 40, 28, a).r(3, 24, 40, 4, '#A9DDE5');
            for (var y = 31; y < 51; y += 7) for (var x = 6; x < 36; x += 8) s.r(x + (y % 2 ? 0 : 4), y, 2, 2, '#F2C46A');
            s.r(38, 28, 5, 24, b).r(2, 50, 42, 6, '#B8783C').r(2, 50, 42, 2, '#D99A55');
            return s.kontura();
        },
        mesa: function () {
            var s = z(48, 28);
            s.r(5, 9, 4, 17, '#A8652A').r(39, 9, 4, 17, '#A8652A').r(2, 2, 44, 6, '#DDA05A').r(2, 7, 44, 3, '#B8783C');
            s.r(8, 4, 9, 1, '#C98F4E').r(26, 5, 13, 1, '#C98F4E');
            return s.kontura();
        },
        silla: function () {
            var s = z(22, 34), a = '#C9603A', b = '#9A4526';
            s.r(3, 2, 3, 30, b).r(16, 2, 3, 30, b).r(3, 3, 16, 3, a).r(3, 9, 16, 3, a).r(2, 17, 18, 5, '#F2C46A').r(2, 21, 18, 2, a);
            return s.kontura();
        },
        lampara: function () {
            var s = z(24, 48);
            s.t([[7, 2], [17, 2], [22, 17], [2, 17]], '#F7D35F').t([[7, 2], [10, 2], [8, 17], [2, 17]], '#FFF1B0').r(2, 15, 20, 2, '#E08A2A');
            s.r(11, 17, 2, 26, '#8A5020').e(12, 44, 7, 2.6, '#A8652A');
            return s.kontura();
        },
        libro: function () {
            var s = z(24, 14);
            s.t([[1, 3], [12, 5], [12, 13], [1, 11]], '#D6453A').t([[23, 3], [12, 5], [12, 13], [23, 11]], '#B2332B');
            s.t([[2, 1], [12, 3], [12, 11], [2, 9]], '#FFFDF8').t([[22, 1], [12, 3], [12, 11], [22, 9]], '#F0E4CC').r(11, 3, 2, 9, '#C9B08A');
            [4, 6].forEach(function (y) { s.r(4, y, 6, 1, '#9A8A70').r(14, y, 6, 1, '#9A8A70'); });
            return s.kontura();
        },
        reloj: function (k) {
            var s = z(22, 22);
            s.e(11, 11, 9.5, 9.5, '#C9603A').e(11, 11, 7.5, 7.5, W);
            [[11, 4], [11, 17], [4, 11], [17, 11]].forEach(function (q) { s.p(q[0], q[1], '#8A5020'); });
            s.l(11, 11, 11, 6, K).l(11, 11, k % 2 ? 15 : 14, k % 2 ? 11 : 13, '#D6453A');
            return s.kontura();
        },
        ventana: function () {
            var s = z(46, 34);
            s.r(3, 3, 40, 26, '#FFF3DC').r(6, 6, 34, 20, '#8FD0E0').e(14, 24, 11, 6, '#6BAA4A', '#8FD0E0').e(32, 26, 13, 7, '#84B24A', '#8FD0E0').e(32, 11, 3, 3, '#F7D35F');
            s.r(22, 6, 2, 20, '#FFF3DC').r(6, 15, 34, 2, '#FFF3DC').r(1, 29, 44, 3, '#D9A86C');
            s.t([[3, 2], [13, 2], [6, 20], [3, 24]], '#E8796B').t([[43, 2], [33, 2], [40, 20], [43, 24]], '#E8796B').r(1, 1, 44, 2, '#B8783C');
            return s.kontura();
        },
        espejo: function () {
            var s = z(24, 36);
            s.e(12, 18, 10.5, 16, '#F2C46A').e(12, 18, 8, 13.5, '#BFE3E8').l(8, 14, 13, 8, W, 2).l(9, 22, 16, 13, W);
            return s.kontura();
        },
        planta: function () {
            var s = z(28, 38), a = '#5F9A4C', b = '#417531';
            s.l(14, 26, 14, 10, b, 2).e(8, 16, 6, 3.5, a).e(20, 13, 6, 3.5, a).e(7, 9, 5, 3.5, '#84B24A').e(19, 6, 5.5, 3.5, '#84B24A').e(13, 4, 3.4, 3.4, a).e(8, 22, 5, 2.6, b).e(21, 21, 5, 2.6, b);
            s.t([[5, 25], [23, 25], [20, 37], [8, 37]], '#3F8FB5').r(4, 24, 20, 3, '#69B0CC');
            return s.kontura();
        },
        llave: function () {
            var s = z(24, 13), a = '#F2C046';
            s.e(6.5, 6.5, 5.5, 5.5, a).r(10, 5, 12, 3, a).r(16, 8, 2, 3, a).r(20, 8, 2, 3, a).r(11, 5, 11, 1, '#FFE59A');
            s.kontura(); s.e(6, 6.5, 2.2, 2.2, null); s.loks(6, 6.5, 3, O);
            return s;
        },
        puerta: function () {
            var s = z(34, 52), a = '#2F7F8F', b = '#24616E';
            s.e(17, 14, 15, 13, '#E9C48E').r(2, 14, 30, 37, '#E9C48E').e(17, 15, 12, 11, a).r(5, 15, 24, 36, a);
            [11, 17, 23].forEach(function (x) { s.r(x, 6, 1, 45, b); });
            s.r(5, 22, 24, 2, b).r(5, 40, 24, 2, b).e(25.5, 32, 1.8, 1.8, '#F2C46A');
            return s.kontura();
        },
        caja: function (k) {
            var s = z(32, 28);
            s.r(3, 12, 26, 14, '#C98F4E').r(3, 12, 26, 3, '#A8652A').r(24, 15, 5, 11, '#B07A3C').r(14, 15, 4, 11, '#F0DDB4');
            if (k) s.r(5, 13, 22, 3, '#6B3F22').t([[3, 12], [29, 12], [31, 5], [1, 5]], '#DDA865');
            else s.t([[1, 12], [6, 5], [26, 5], [31, 12]], '#DDA865').r(14, 5, 4, 8, '#F0DDB4');
            return s.kontura();
        },
        // ---- maiznīca ----
        horno: function (k) {
            var s = z(50, 62), u = k % 2;
            s.r(17, 1, 14, 18, '#B8603C').r(17, 1, 14, 3, '#D98A5A').e(24.5, 34, 23, 20, '#D98A5A').r(2, 34, 46, 26, '#D98A5A');
            for (var y = 20; y < 60; y += 6) for (var x = 0; x < 50; x++) { if (s.c(x, y) === '#D98A5A') s.p(x, y, '#B8603C'); if ((x + (y % 12 < 6 ? 4 : 0)) % 10 === 0) for (var j = 0; j < 6; j++) if (s.c(x, y + j) === '#D98A5A') s.p(x, y + j, '#B8603C'); }
            s.e(24.5, 41, 14, 12, '#7A3B22').r(11, 41, 28, 10, '#7A3B22').e(24.5, 42, 11, 9, '#2A1A10').r(14, 42, 22, 8, '#2A1A10');
            s.e(20, 48, 4, 4 + u, '#E5532F').e(28, 48, 5, 5 - u, '#E5532F').e(21, 49, 2, 2 + u, '#F7C93F').e(28, 49, 2.6, 3, '#F7C93F').r(13, 50, 24, 2, '#8A5020');
            return s.kontura();
        },
        harina: function () {
            var s = z(28, 32);
            s.t([[5, 8], [23, 8], [26, 30], [2, 30]], '#F6E9CF').t([[19, 8], [23, 8], [26, 30], [20, 30]], '#DFC9A0').r(6, 3, 16, 5, '#F6E9CF').r(5, 7, 18, 2, '#C9603A').e(14, 4, 7, 2, W);
            s.l(14, 26, 14, 15, '#C98F3A'); [[11, 16], [17, 16], [11, 19], [17, 19], [11, 22], [17, 22], [14, 14]].forEach(function (q) { s.e(q[0] + .5, q[1] + .5, 1.8, 1.4, '#E0A326'); });
            return s.kontura();
        },
        cruasan: function () {
            var s = z(28, 17), a = '#DE963E', b = '#B06A22';
            s.e(14, 9, 9, 6.5, a).e(6, 11, 4.8, 4, a).e(22, 11, 4.8, 4, a).e(14, 15.5, 6, 3, null).e(11, 5, 3, 1.4, '#F7CB82', a).e(18, 6, 2, 1, '#F7CB82', a);
            [[10, 3, 8, 13], [17, 3, 19, 13], [5, 8, 5, 14], [22, 8, 22, 14]].forEach(function (q) { for (var t = 0; t <= 10; t++) { var x = Math.round(q[0] + (q[2] - q[0]) * t / 10), y = Math.round(q[1] + (q[3] - q[1]) * t / 10); if (s.c(x, y)) s.p(x, y, b); } });
            return s.kontura();
        },
        galleta: function () {
            var s = z(20, 19), a = '#DDA050';
            s.e(10, 9.5, 8.5, 8, a).e(10, 14.5, 7, 3, '#BC7C34', a).e(7, 5, 3, 1.5, '#F2C684', a);
            [[5, 8], [10, 4], [13, 9], [8, 12], [14, 13], [9, 8]].forEach(function (q) { s.r(q[0], q[1], 2, 2, '#5A2E18'); });
            return s.kontura();
        },
        cafe: function (k) {
            var s = z(24, 24), d = k % 2;
            s.e(11, 21, 9, 2, '#E9D3B0').loks(18, 14, 4, '#D6453A').r(4, 10, 14, 10, '#D6453A').r(15, 10, 3, 10, '#B2332B').e(11, 10, 7, 2, '#5A2E18').r(5, 19, 12, 2, '#D6453A');
            s.kontura();
            [[8, 0], [13, 1]].forEach(function (q) { s.p(q[0] + d, 1 + q[1], W).p(q[0] + 1 - d, 3 + q[1], W).p(q[0] + d, 5 + q[1], W).p(q[0] + d, 2 + q[1], W).p(q[0] + 1 - d, 4 + q[1], W); });
            return s;
        },
        leche: function () {
            var s = z(18, 28);
            s.r(3, 10, 12, 16, '#FFFDF8').t([[3, 11], [6, 4], [12, 4], [15, 11]], '#BFE3E8').r(6, 2, 6, 3, '#3F8FB5').r(12, 11, 3, 15, '#DCE6E4').r(3, 15, 12, 6, '#3F8FB5').e(9, 18, 2.4, 2, W);
            return s.kontura();
        },
        tarta: function () {
            var s = z(34, 28), a = '#F6D9A0';
            s.e(17, 24, 15.5, 3, '#A9DDE5').r(5, 13, 24, 10, a).e(17, 23, 12, 2.6, a).r(5, 17, 24, 2, '#E4487A').e(17, 13, 12, 4, W);
            for (var x = 5; x < 29; x += 4) s.r(x, 14, 3, 3 + (x % 8 ? 2 : 0), W);
            [[9, 11], [15, 9], [22, 11], [17, 13]].forEach(function (q) { s.e(q[0], q[1], 2.2, 2, '#D8352F').p(q[0] - 1, q[1] - 1, '#F79A86'); });
            s.r(16, 2, 2, 6, '#3F8FB5').r(16, 1, 2, 2, '#F7C93F');
            return s.kontura();
        },
        lete: function () {
            var s = z(178, 22);
            s.r(1, 4, 176, 4, '#E3AE66').r(1, 7, 176, 1, '#A8652A').r(2, 8, 174, 13, '#A8402C');
            for (var x = 8; x < 174; x += 14) s.r(x, 10, 10, 9, '#C0553C').r(x, 10, 10, 1, '#D9785C');
            return s.kontura();
        },
        panaderia: function () {
            var s = maja('#F6D77C', '#DDB455', '#C9603A', '#A8402C'), x;
            for (x = 8; x < 66; x++) { var g = (x - 8) % 6; s.r(x, 27, 1, 6, Math.floor((x - 8) / 6) % 2 ? '#FFF3DC' : '#D6453A'); if (g > 0 && g < 5) s.r(x, 33, 1, 1, Math.floor((x - 8) / 6) % 2 ? '#EAD6B4' : '#B2332B'); }
            s.r(7, 26, 60, 1, O);
            s.r(22, 12, 30, 12, O).r(23, 13, 28, 10, '#FFF3DC').e(37, 18, 11, 3.6, '#D98F3C'); [31, 36, 41].forEach(function (q) { s.l(q, 19, q + 2, 16, '#FBE3A0'); });
            return s;
        },
        // ---- ārā ----
        perro: function (k) {
            var s = z(32, 28), a = '#C98A4B', b = '#7A4A26', d = k % 2;
            s.l(25, 16, 28 + d, 9, a, 2).e(19, 18, 9, 5.5, a);
            [12, 15, 22, 25].forEach(function (x, i) { s.r(x, 20, 3, 7, i % 2 ? '#A8652A' : a); });
            s.e(10, 10, 7, 6.5, a).e(6, 13, 4.5, 3, '#F6E3C4').t([[12, 3], [18, 5], [17, 15], [13, 13]], b).r(2, 11, 3, 2, K).r(8, 8, 2, 3, K).p(8, 8, W);
            if (d) s.r(5, 15, 2, 3, '#E8796B'); s.r(11, 16, 6, 2, '#D6453A').p(13, 18, '#F2C46A').e(21, 15, 4, 2.4, b, a);
            return s.kontura();
        },
        tomate: function () {
            var s = z(20, 19), a = '#E2412E';
            s.e(10, 11, 8.5, 7, a).e(12, 15, 6, 3, '#B32A1E', a).e(6, 8, 2, 1.6, '#F79A86').r(9, 1, 2, 4, '#4A8238').e(10, 5, 5, 1.4, '#5F9A4C').l(6, 6, 5, 8, '#5F9A4C').l(13, 6, 14, 8, '#5F9A4C');
            return s.kontura();
        },
        platano: function () {
            var s = z(26, 19), a = '#F7D035';
            for (var t = 0; t <= 40; t++) { var u = t / 40, x = 3 + 19 * u, y = 5 + 10 * Math.sin(u * 2.5 + .1) - (u > .8 ? 3 * (u - .8) * 5 : 0), r = 1.2 + 2.6 * Math.sin(Math.min(1, u + .08) * 3); s.e(x, y, Math.max(1, r), Math.max(1, r), a); }
            for (x = 6; x < 20; x++) for (y = 18; y > 4; y--) if (s.c(x, y)) { s.p(x, y, '#D9A31F'); break; }
            s.r(2, 3, 3, 3, '#7A4A26').r(21, 6, 2, 2, '#7A4A26').l(7, 9, 13, 12, '#FFEE9A');
            return s.kontura();
        },
        cesta: function () {
            var s = z(28, 27), a = '#D9A45A', b = '#A8652A';
            s.loks(14, 12, 10, b); s.t([[2, 13], [26, 13], [23, 26], [5, 26]], a).r(1, 12, 26, 3, '#E9C48E');
            for (var y = 16; y < 26; y += 3) for (var x = 3; x < 26; x += 4) if (s.c(x + (y % 2 ? 2 : 0), y) === a) s.r(x + (y % 2 ? 2 : 0), y, 2, 2, b);
            s.r(1, 15, 26, 1, b);
            return s.kontura();
        },
        caballo: function (k) {
            var s = z(50, 44), a = '#B5713A', b = '#5A2E18', d = k % 2;
            s.l(43, 19, 46, 31 + d, b, 3);
            [[17, 1], [22, 0], [35, 1], [40, 0]].forEach(function (q) { s.r(q[0], 28, 4, 12 + q[1], q[1] ? a : '#8F552A').r(q[0], 39 + q[1], 4, 3, b); });
            s.e(30, 24, 14, 7.5, a).t([[15, 25], [9, 8], [17, 5], [27, 20]], a).e(8, 11 + d, 7, 4.5, a).e(4, 13 + d, 3.5, 3, '#E9C48E').t([[12, 6 + d], [13, 1 + d], [16, 6 + d]], a);
            s.l(16, 4, 25, 18, b, 3).r(9, 9 + d, 2, 2, K).p(3, 12 + d, b).e(30, 29, 10, 2, '#8F552A', a).r(12, 5 + d, 3, 5, W);
            return s.kontura();
        },
        huevo: function () {
            var s = z(18, 17);
            s.e(9, 13, 8, 3, '#D9A45A').e(9, 8, 4.8, 6.3, '#FFF3DC').e(11, 10, 2.8, 4, '#EBD3AC', '#FFF3DC').p(7, 5, W).r(1, 12, 16, 2, '#C98F3A').p(4, 11, '#C98F3A').p(14, 11, '#C98F3A');
            return s.kontura();
        },
        tractor: function (k) {
            var s = z(54, 42), a = '#4E9A3F', b = '#37742C', d = k % 2;
            s.r(26, 3, 20, 3, a).r(28, 6, 2, 13, b).r(42, 6, 3, 13, b).r(30, 6, 12, 12, '#BFE3E8').r(6, 17, 40, 14, a).r(6, 27, 40, 4, b).r(6, 17, 40, 2, '#84C46A').r(12, 6, 3, 12, '#5A4A40').r(5, 20, 3, 5, '#F7D35F');
            s.e(38, 29, 11.5, 11.5, '#3A2A22').e(38, 29, 6, 6, '#F2C046').e(38, 29, 2, 2, b).e(12, 34, 6.5, 6.5, '#3A2A22').e(12, 34, 3, 3, '#F2C046');
            s.kontura(); if (d) s.e(13, 3, 2.4, 1.6, W);
            return s;
        },
        estrella: function () {
            var s = z(24, 23), p = [];
            for (var i = 0; i < 10; i++) { var r = i % 2 ? 4.6 : 11, a = -Math.PI / 2 + i * Math.PI / 5; p.push([12 + r * Math.cos(a), 12 + r * Math.sin(a)]); }
            s.t(p, '#F0812E').e(12, 12, 2.6, 2.6, '#F7B267'); [[12, 5], [6, 10], [18, 10], [8, 17], [16, 17]].forEach(function (q) { s.p(q[0], q[1], '#FFE1B0'); });
            return s.kontura();
        },
        concha: function () {
            var s = z(24, 20), a = '#F4A9A0';
            s.e(12, 11, 10.5, 9.5, a).r(0, 15, 24, 5, null).t([[8, 14], [16, 14], [15, 19], [9, 19]], a);
            [[3, 9], [7, 4], [12, 2], [17, 4], [21, 9]].forEach(function (q) { for (var t = 0; t <= 12; t++) { var x = Math.round(q[0] + (12 - q[0]) * t / 12), y = Math.round(q[1] + (17 - q[1]) * t / 12); if (s.c(x, y)) s.p(x, y, '#D9736B'); } });
            return s.kontura();
        },
        gaviota: function (k) {
            var s = z(30, 25), d = k % 2;
            s.e(16, 13, 9, 5.5, W).t([[14, 9], [28, 12], [27, 15], [14, 16]], '#8FB0C4').r(25, 12, 4, 2, K).e(8, 7 + d, 4.6, 4.2, W).r(7, 9, 5, 5, W).r(1, 7 + d, 4, 2, '#F2A53A').r(6, 5 + d, 2, 2, K);
            s.r(13, 18, 1, 5, '#E08A2A').r(18, 18, 1, 5, '#E08A2A').r(11, 23, 3, 1, '#E08A2A').r(16, 23, 3, 1, '#E08A2A');
            return s.kontura();
        },
        farola: function () { return S.laterna(); },
        toalla: function () { return S.dvielis(); },
        // ---- varoņu piederumi: 38×40, ķermenis sākas 3,18 ----
        aks_rosa: function () {
            var s = z(38, 40), h = '#6B3420';
            h = '#3E2A3C'; s.e(18, 19, 11, 4.5, h).e(7, 23, 3.4, 4, h).e(15, 17, 4, 1, '#6A4A66', h).kontura();
            [[26, 14], [29, 17], [26, 20], [23, 17]].forEach(function (q) { s.e(q[0], q[1], 2.2, 2.2, '#E4487A'); }); s.e(26, 17, 1.6, 1.6, '#F7C93F');
            return s;
        },
        aks_paco: function () {
            var s = z(38, 40);
            s.e(12, 9, 5.5, 5, W).e(24, 9, 5.5, 5, W).e(18, 7, 6, 5.5, W).r(10, 10, 16, 9, W).r(10, 16, 16, 3, '#E3D6C0').r(14, 11, 1, 5, '#E3D6C0').r(21, 11, 1, 5, '#E3D6C0').kontura();
            s.e(15, 30, 3.4, 1.6, '#4A2810').e(21, 30, 3.4, 1.6, '#4A2810').p(11, 28, '#4A2810').p(24, 28, '#4A2810');
            return s;
        },
        aks_lola: function () {
            var s = z(38, 40);
            s.e(18, 18.5, 14.5, 3, '#F2C46A').e(18, 13, 7.5, 6.5, '#F2C46A').e(16, 9.5, 3, 1.4, '#FFE59A').r(11, 15, 14, 2, '#D6453A').kontura();
            return s;
        },
        aks_capitan: function () {
            var s = z(38, 40);
            s.e(18, 12, 11, 5, W).r(9, 14, 18, 4, '#2B4A6B').r(8, 18, 20, 2, '#1E2E3E').e(18, 14.5, 2, 2, '#F2C46A').kontura();
            s.e(18, 34, 8, 3.4, '#FFFDF8').r(11, 31, 3, 3, '#FFFDF8').r(23, 31, 3, 3, '#FFFDF8').e(15, 36, 3, 1, '#E3D6C0').e(21, 36, 3, 1, '#E3D6C0');
            return s;
        },
        aks_abuela: function () {
            var s = z(38, 40), h = '#F6EFE2';
            [7, 11, 16, 21, 26, 29].forEach(function (x, i) { s.e(x, i % 5 ? 19 : 22, 4, 3.6, h); }); s.e(18, 13, 3.6, 3, h); [9, 14, 19, 24].forEach(function (x) { s.r(x, 20, 3, 1, '#D9CBB4'); }); s.kontura().r(14, 15, 9, 2, '#8E5A9E');
            s.loks(13, 27.5, 4.4, '#8E3A5E').loks(23, 27.5, 4.4, '#8E3A5E').r(17, 27, 2, 1, '#8E3A5E');
            for (var x = 4; x < 32; x++) s.r(x, 33 + (x % 4 < 2 ? 0 : 1), 1, 2, x % 4 < 2 ? '#8E5A9E' : '#B58AC2');
            return s;
        },
        // ---- vide (vienmēr krāsaina, nav skenējama) ----
        maja2: function () { return maja('#F3B98A', '#DB986A', '#B8503A', '#5B7F3F'); },
        maja3: function () { return maja('#F6D77C', '#DDB455', '#C9603A', '#A8402C'); },
        maja4: function () { return maja('#BFD9C4', '#9CBDA5', '#D27A3E', '#7E4A2A'); },
        koks2: function () { return koks('#84B24A', '#5F8C38', '#B4D36C'); },
        krums: function () {
            var s = z(26, 19), a = '#5F9A4C';
            s.e(8, 11, 7, 6.5, a).e(18, 11, 7, 6.5, a).e(13, 8, 7, 6.5, a).e(15, 16, 10, 2, '#417531', a).e(10, 5, 3, 2, '#94C45E', a);
            [[6, 10], [13, 8], [19, 11], [11, 13], [17, 6]].forEach(function (q) { s.r(q[0], q[1], 2, 2, '#F0A0B4').p(q[0], q[1], '#FFE1E6'); });
            return s.kontura();
        },
        stends: function (k) {
            var s = z(58, 50), kr = ['#D6453A', '#2F7F8F', '#E08A2A', '#5B8F3F', '#A8402C'][k % 5];
            s.r(4, 12, 50, 24, '#6B3F22').r(4, 12, 50, 5, '#51301A').r(4, 12, 3, 36, '#A8652A').r(51, 12, 3, 36, '#A8652A');
            for (var x = 1; x < 57; x++) { var j = Math.floor((x - 1) / 7), g = (x - 1) % 7; s.r(x, 3, 1, 11, j % 2 ? '#FFF3DC' : kr); if (g > 0 && g < 6) s.r(x, 14, 1, 2, j % 2 ? '#EAD6B4' : kr); }
            s.r(1, 3, 56, 1, '#FBE3A0');
            s.r(2, 31, 54, 4, '#E3AE66').r(2, 34, 54, 1, '#A8652A').r(3, 35, 52, 13, '#C98544');
            for (x = 9; x < 54; x += 8) s.r(x, 35, 1, 13, '#A8652A');
            return s.kontura();
        },
        zogs: function () {
            var s = z(34, 17), a = '#C98F4E';
            s.r(1, 5, 32, 2, a).r(1, 10, 32, 2, a);
            [4, 15, 26].forEach(function (x) { s.r(x, 2, 4, 14, '#E0AC6A').r(x + 3, 2, 1, 14, '#A8652A'); });
            return s.kontura();
        },
        laterna: function () {
            var s = z(12, 38);
            s.r(5, 12, 2, 23, '#2F5F55').r(3, 34, 6, 2, '#2F5F55').r(3, 4, 6, 8, '#F7D98A').r(5, 5, 2, 5, '#FFF6D8').r(2, 2, 8, 2, '#2F5F55').r(3, 12, 6, 1, '#2F5F55');
            return s.kontura();
        },
        pods: function () {
            var s = z(18, 22);
            s.e(9, 8, 7, 6, '#5F9A4C').t([[3, 12], [15, 12], [13, 21], [5, 21]], '#C9603A').r(2, 11, 14, 2, '#DB7A4E');
            [[4, 6], [9, 3], [13, 7], [8, 8]].forEach(function (q) { s.r(q[0], q[1], 2, 2, '#D6453A').p(q[0], q[1], '#F79A86'); });
            return s.kontura();
        },
        saulespuke: function () {
            var s = z(16, 30);
            s.r(7, 12, 2, 17, '#4A8238').e(4, 21, 3, 1.6, '#6BAA4A').e(12, 18, 3, 1.6, '#6BAA4A').e(8, 7.5, 6.5, 6.5, '#F7C93F').e(8, 7.5, 3.4, 3.4, '#7A4420').p(7, 6, '#A8652A');
            return s.kontura();
        },
        dvielis: function () {
            var s = z(22, 32);
            for (var y = 1; y < 31; y++) s.r(1, y, 20, 1, Math.floor(y / 5) % 2 ? '#FFF3DC' : '#3F8FB5');
            return s.kontura('#8A6A45');
        }
    };

    function audekls(s, peleks) {
        var c = document.createElement('canvas'); c.width = s.w; c.height = s.h;
        var g = c.getContext('2d'), im = g.createImageData(s.w, s.h);
        for (var i = 0; i < s.d.length; i++) {
            if (!s.d[i]) continue;
            var n = parseInt(s.d[i].slice(1), 16), r = n >> 16, gr = n >> 8 & 255, b = n & 255;
            if (peleks) { var v = 52 + (r * .3 + gr * .59 + b * .11) * .68; r = v - 2; gr = v; b = v + 5; }
            im.data[i * 4] = r; im.data[i * 4 + 1] = gr; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = 255;
        }
        g.putImageData(im, 0, 0);
        return c;
    }
    root.ZIMEJUMI = { zimet: S, z: z, audekls: audekls };
})(window);
