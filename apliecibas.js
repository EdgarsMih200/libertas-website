// Apliecības (tikai administratoram): forma → A4 lapa → drukāt / saglabāt PDF.
// Izsniedzēja vārds un personas kods nāk no D1 rekvizītiem (/api/admin/rekviziti) — repo ir publisks, kodu šeit nerakstīt.
(function() {
    'use strict';
    var REZ_B11 = [
        "Spēj vienkāršā veidā sazināties un risināt praktiskas situācijas ceļojumu laikā (lidostā, stacijā, rezervējot naktsmītnes viesnīcās) un reaģēt ārkārtas situācijās.",
        "Prot precīzi raksturot priekšmetus un darbības, izmantojot pareizu īpašības vārdu klasifikāciju un apstākļa vārdus.",
        "Spēj lasīt un saprast īsus, vienkāršus tekstus ar paredzamu struktūru (grāmatu anotācijas, TV programmas, ceļojumu maršrutus).",
        "Izprot un lieto specifiskas gramatiskās struktūras, piemēram, nekatras dzimtes artikulu lo.",
        "Spēj apmainīties ar informāciju un paust viedokli par tādām personīgām un sabiedriskām tēmām kā izglītība, literatūra, kino, mūzika, televīzija un tehnoloģiju loma ikdienā."
    ];
    var VEIDNES = { b11: { kods: 'SVB1.1' }, a1: { kods: 'SVA1', bilde: 'assets/apliecibas/a1-fons.webp' }, a2: { kods: 'SVA2', bilde: 'assets/apliecibas/a2-fons.webp' } };
    var $ = function(id) { return document.getElementById('ap-' + id); };
    var lapa = $('lapa'), panelis = $('panelis');
    var LAUKI = ['vards', 'nr', 'izdevejs', 'programma', 'stundas'];

    function atmina(k, v) {
        try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
    }
    var izsniegtas = [];
    // nākamais brīvais numurs: lielākais no reģistra un šī pārlūka pēdējā (SVB1.1/0007 → SVB1.1/0008)
    function nakamais(v) {
        var kods = VEIDNES[v].kods + '/', n = 0;
        izsniegtas.map(function(a) { return a.nr; }).concat(atmina('apliecibaNr_' + v) || '').forEach(function(nr) {
            if (nr.indexOf(kods) === 0 && /^\d+$/.test(nr.slice(kods.length))) n = Math.max(n, Number(nr.slice(kods.length)));
        });
        return kods + String(n + 1).padStart(4, '0');
    }
    function zina(teksts, kluda) { var s = $('statuss'); s.textContent = teksts; s.className = 'ap-statuss' + (kluda ? ' ap-statuss--kluda' : ''); }
    function vieta(l) { return lapa.querySelector('[data-l="' + l + '"]'); }
    // samazina burtus, līdz teksts ietilpst: platumā (daļa no lapas) vai augstumā (px lapas mērogā)
    function ietilpinat(e, bloks, der) {
        bloks.style.fontSize = '';
        var f = parseFloat(getComputedStyle(bloks).fontSize);
        while (f > 12 && !der(e.getBoundingClientRect(), lapa.getBoundingClientRect())) { f -= .5; bloks.style.fontSize = f + 'px'; }
    }
    function platums(d) { return function(r, l) { return r.width <= l.width * d; }; }

    function zimet() {
        var v = $('veidne').value;
        var bilde = VEIDNES[v].bilde;
        lapa.className = 'ap-lapa ap-lapa--' + v + (bilde ? ' ap-lapa--bilde' : '');
        if (bilde && $('bilde').getAttribute('src') !== bilde) $('bilde').src = bilde;
        $('b11-lauki').hidden = v !== 'b11'; $('bilde-piez').hidden = !bilde;
        LAUKI.forEach(function(l) { vieta(l).textContent = $(l).value.trim(); });
        if (!$('vards').value.trim()) vieta('vards').textContent = 'Vārds Uzvārds';
        vieta('ir').textContent = 'ir ' + $('dzimte').value + ' neformālās izglītības programmu';
        var ol = vieta('rezultati'); ol.textContent = '';
        $('rezultati').value.split('\n').map(function(x) { return x.trim(); }).filter(Boolean).forEach(function(x) {
            var li = document.createElement('li'); li.textContent = x; ol.appendChild(li);
        });
        ietilpinat(vieta('vards'), vieta('vards').parentNode, platums(.765));
        ietilpinat(vieta('izdevejs'), vieta('izdevejs').parentNode, platums(.5));
        if (v === 'b11') {
            ietilpinat(vieta('programma'), vieta('programma').parentNode, platums(.72));
            ietilpinat(ol, ol.parentNode, function(r, l) { return r.bottom - l.top <= l.height * .957; });
        }
    }
    function mainitVeidni() { $('nr').value = nakamais($('veidne').value); zimet(); }

    function sakt(rk) {
        $('izdevejs').value = [rk.vards, rk.pers_kods].filter(Boolean).join('  ');
        $('programma').value = 'Spāņu valoda (B1.1)';
        $('stundas').value = 42;
        $('rezultati').value = REZ_B11.join('\n');
        $('zinojums').hidden = true; panelis.hidden = false; lapa.hidden = false;
        // ?id=N: atver jau izsniegtu apliecību
        var id = Number(new URLSearchParams(location.search).get('id')), esosa = izsniegtas.filter(function(a) { return a.id === id; })[0];
        if (esosa) {
            ['veidne', 'vards', 'dzimte', 'nr'].forEach(function(l) { $(l).value = esosa[l]; });
            if (esosa.veidne === 'b11') ['programma', 'stundas', 'rezultati'].forEach(function(l) { $(l).value = esosa[l]; });
            zimet();
        } else mainitVeidni();
        if (document.fonts) document.fonts.ready.then(zimet);
        panelis.addEventListener('input', function(e) { zina(''); if (e.target.id === 'ap-veidne') mainitVeidni(); else zimet(); });
        panelis.addEventListener('submit', function(e) {
            e.preventDefault();
            var truk = ['vards', 'nr', 'izdevejs'].filter(function(l) { return !$(l).value.trim(); })[0];
            if (truk) { $(truk).focus(); $(truk).setCustomValidity('Aizpildi šo lauku'); $(truk).reportValidity(); $(truk).setCustomValidity(''); return; }
            // fona attēlam jābūt ielādētam, citādi PDF būtu bez tā
            var b = $('bilde');
            if (VEIDNES[$('veidne').value].bilde && !(b.complete && b.naturalWidth)) { zina('Fona attēls vēl nav ielādējies. Pagaidi mirkli un mēģini vēlreiz.', true); return; }
            saglabat(false);
        });
    }

    // vispirms reģistrs (administrācijas cilne «Apliecības»), tad drukas logs
    function saglabat(aizvietot) {
        var poga = panelis.querySelector('.ap-poga'), d = { veidne: $('veidne').value, aizvietot: aizvietot };
        ['vards', 'dzimte', 'nr', 'programma', 'stundas', 'rezultati'].forEach(function(l) { d[l] = $(l).value; });
        poga.disabled = true; zina('Saglabā…');
        fetch('/api/admin/apliecibas', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }).then(function(r) {
            return r.json().catch(function() { return {}; }).then(function(x) { return { ok: r.ok, x: x }; });
        }).then(function(o) {
            poga.disabled = false;
            if (!o.ok && o.x.aiznemts) {
                zina(o.x.error + '.', true);
                if (confirm(o.x.error + '. Aizstāt to ar «' + d.vards.trim() + '»?')) saglabat(true);
                return;
            }
            if (!o.ok) { zina((o.x.error || 'Neizdevās saglabāt') + '. PDF netika izveidots.', true); return; }
            var ap = o.x.aplieciba, vecais = document.title;
            izsniegtas = izsniegtas.filter(function(a) { return a.id !== ap.id; }).concat(ap);
            atmina('apliecibaNr_' + d.veidne, ap.nr);
            zina('Nr. ' + ap.nr + ' reģistrēta kā izsniegta ✓');
            document.title = 'Apliecība_' + ap.nr.replace(/[\\/:*?"<>|]/g, '-') + '_' + ap.vards; // PDF faila nosaukums
            window.addEventListener('afterprint', function() { document.title = vecais; }, { once: true });
            window.print();
        }).catch(function() { poga.disabled = false; zina('Nav savienojuma. PDF netika izveidots, mēģini vēlreiz.', true); });
    }

    function ieladet(url) { return fetch(url, { credentials: 'same-origin' }).then(function(r) {
        if (r.status === 401 || r.status === 403) throw new Error('piekluve');
        if (!r.ok) throw new Error('kluda');
        return r.json();
    }); }
    Promise.all([ieladet('/api/admin/rekviziti'), ieladet('/api/admin/apliecibas')]).then(function(d) { izsniegtas = d[1].apliecibas; sakt(d[0].rekviziti || {}); }).catch(function(e) {
        var z = $('zinojums');
        z.textContent = e.message === 'piekluve' ? 'Šī lapa ir tikai administratoram. ' : 'Neizdevās ielādēt. Pārlādē lapu vai atver ';
        var a = document.createElement('a'); a.href = 'admin.html'; a.textContent = e.message === 'piekluve' ? 'Ienākt administrācijā' : 'administrāciju'; z.appendChild(a);
    });
})();
