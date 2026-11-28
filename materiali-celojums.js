// Ceļojuma komplekts (materiali-celojums.html): valodas izvēle (ES/EN/SV/NO) un kartes uzdevums.
// Saturs katrā valodā ir lapā (.ck-v[data-v]); šeit tikai pārslēdz body[data-ck] un atceras izvēli.
(function () {
    var VALODAS = ['es', 'en', 'sv', 'nb'];
    var body = document.body;

    function lasit() {
        var m = /[?&]valoda=([a-z]+)/.exec(location.search);
        if (m && VALODAS.indexOf(m[1]) !== -1) return m[1];
        try { var s = localStorage.getItem('celojumsValoda'); if (VALODAS.indexOf(s) !== -1) return s; } catch (e) {}
        return 'es';
    }

    function iestatit(v, saglabat) {
        if (VALODAS.indexOf(v) === -1) return;
        if (window.MAT_RUNA && window.speechSynthesis) speechSynthesis.cancel();
        body.setAttribute('data-ck', v);
        document.querySelectorAll('.ck-valodas button[data-v]').forEach(function (b) {
            b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false');
        });
        if (saglabat) { try { localStorage.setItem('celojumsValoda', v); } catch (e) {} }
        if (karte) karte.atjaunot();
    }

    document.querySelectorAll('.ck-valodas button[data-v]').forEach(function (b) {
        b.addEventListener('click', function () { iestatit(b.getAttribute('data-v'), true); });
    });

    // KARTES UZDEVUMS: norāde izvēlētajā valodā → klikšķis uz vietas (pogas vai kartē)
    var karte = (function () {
        var bloks = document.querySelector('.ck-karte-bloks');
        if (!bloks) return null;
        var dati = JSON.parse(bloks.querySelector('script[type="application/json"]').textContent);
        var svg = bloks.querySelector('.ck-karte');
        var norade = bloks.querySelector('.ck-norade');
        var noradeLv = bloks.querySelector('.ck-norade-lv');
        var nr = bloks.querySelector('.ck-karte-nr');
        var rez = bloks.querySelector('.ck-karte-rez');
        var talak = bloks.querySelector('.ck-karte-talak');
        var cels = svg.querySelector('.ck-cels');
        var pogas = bloks.querySelectorAll('.ck-vieta-poga');
        var i = 0, punkti = 0, atbildets = false;

        function valoda() { return body.getAttribute('data-ck') || 'es'; }

        function zimet() {
            var m = dati.marsruti[i], v = valoda();
            norade.textContent = m[v];
            norade.setAttribute('lang', v === 'nb' ? 'nb' : v);
            noradeLv.textContent = m.lv;
            nr.textContent = (i + 1) + ' / ' + dati.marsruti.length;
            pogas.forEach(function (p) {
                p.querySelector('span').textContent = dati.vietas[p.getAttribute('data-vieta')][v];
                p.classList.remove('pareizi', 'nepareizi');
                p.disabled = false;
            });
            svg.querySelectorAll('[data-vieta-nos]').forEach(function (t) {
                t.textContent = dati.vietas[t.getAttribute('data-vieta-nos')][v];
            });
            svg.querySelectorAll('.ck-vieta').forEach(function (g) { g.classList.remove('pareizi', 'nepareizi'); });
            cels.setAttribute('points', '');
            cels.classList.remove('redzams');
            noradeLv.hidden = true;
            talak.hidden = true;
            atbildets = false;
        }

        function atbildet(id) {
            if (atbildets) return;
            atbildets = true;
            var m = dati.marsruti[i], ok = id === m.atbilde;
            if (ok) punkti++;
            pogas.forEach(function (p) {
                var pid = p.getAttribute('data-vieta');
                if (pid === m.atbilde) p.classList.add('pareizi');
                else if (pid === id) p.classList.add('nepareizi');
                p.disabled = true;
            });
            var g = svg.querySelector('.ck-vieta[data-vieta="' + m.atbilde + '"]');
            if (g) g.classList.add('pareizi');
            if (!ok) { var n = svg.querySelector('.ck-vieta[data-vieta="' + id + '"]'); if (n) n.classList.add('nepareizi'); }
            cels.setAttribute('points', dati.celi[m.atbilde]);
            void cels.getBoundingClientRect();
            cels.classList.add('redzams');
            noradeLv.hidden = false;
            var beigas = i === dati.marsruti.length - 1;
            rez.textContent = (ok ? 'Pareizi! ' : 'Ne gluži — pareizā vieta iezīmēta kartē. ') +
                (beigas ? 'Rezultāts: ' + punkti + ' / ' + dati.marsruti.length + (punkti === dati.marsruti.length ? ' — ' + dati.uzslava[valoda()] + ' 🎉' : '') : '');
            talak.textContent = beigas ? 'Sākt no jauna' : 'Nākamā norāde';
            talak.hidden = false;
            talak.focus();
        }

        pogas.forEach(function (p) {
            p.addEventListener('click', function () { atbildet(p.getAttribute('data-vieta')); });
        });
        svg.querySelectorAll('.ck-vieta').forEach(function (g) {
            g.addEventListener('click', function () { atbildet(g.getAttribute('data-vieta')); });
        });
        talak.addEventListener('click', function () {
            if (i === dati.marsruti.length - 1) { i = 0; punkti = 0; rez.textContent = ''; } else { i++; rez.textContent = ''; }
            zimet();
        });
        bloks.querySelector('.ck-norade-runat').addEventListener('click', function () {
            if (window.MAT_RUNA) window.MAT_RUNA(norade.textContent, valoda());
        });

        return { atjaunot: function () { if (!atbildets) zimet(); else {
            var v = valoda(), m = dati.marsruti[i];
            norade.textContent = m[v];
            pogas.forEach(function (p) { p.querySelector('span').textContent = dati.vietas[p.getAttribute('data-vieta')][v]; });
            svg.querySelectorAll('[data-vieta-nos]').forEach(function (t) { t.textContent = dati.vietas[t.getAttribute('data-vieta-nos')][v]; });
        } } };
    })();

    iestatit(lasit(), false);
})();
