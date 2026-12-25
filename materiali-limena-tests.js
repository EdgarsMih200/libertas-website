// Līmeņa tests "Kāds ir mans līmenis?" (materiali-limena-tests.html). Viss notiek pārlūkā, atbildes nekur nesūta.
// Jautājumi sakārtoti blokos pēc mūsu kursu programmām. Ja blokā pietiek pareizo atbilžu (slieksnis), tests turpinās ar nākamo
// līmeni; ja nepietiek, iesaka tieši šo līmeni. Pareizā atbilde datos vienmēr ir pirmā, ekrānā secību sajauc.
(function () {
    var TESTI = {
        spanu: {
            nosaukums: 'Spāņu valoda', lang: 'es', slieksnis: 4,
            bloki: [
                { limenis: 'A1', kurss: 'Spāņu valodas pamati A1', saite: 'kurss-spanu-a1.html',
                  par: 'iepazīšanās, artikuli, tagadne, ģimene un ēdieni',
                  j: [
                    ['Hola, me ___ Laura.', ['llamo', 'llama', 'llamas'], '“Mani sauc” = me llamo. Forma llamo pieder pie yo (es).'],
                    ['Riga ___ en Letonia.', ['está', 'es', 'hay'], 'Atrašanās vietu izsaka ar estar: está en…'],
                    ['___ casas son muy grandes.', ['Las', 'Los', 'La'], 'Casa ir sieviešu dzimtē, un šeit ir daudzskaitlis, tāpēc las.'],
                    ['Me ___ las aceitunas.', ['gustan', 'gusta', 'gusto'], 'Garšo vairākas lietas (las aceitunas), tāpēc gustan.'],
                    ['— ¿Cuántos años tienes? — ___', ['Tengo treinta años.', 'Soy treinta años.', 'Estoy treinta años.'], 'Spāniski gadi “ir” ar darbības vārdu tener: tengo … años.']
                  ] },
                { limenis: 'A2', kurss: 'Spāņu valodas pamati A2', saite: 'kurss-spanu-a2.html',
                  par: 'pagātnes laiki, salīdzināšana, iepirkšanās un plāni',
                  j: [
                    ['Esta mañana ___ café con mi hermana.', ['he tomado', 'he tomando', 'ha tomado'], 'Saliktā tagadne: he + tomado. Forma he pieder pie yo, ha — pie él/ella.'],
                    ['Ayer ___ al cine con Ana.', ['fui', 'voy', 'iré'], 'Ayer (vakar) prasa pagātni: ir → fui.'],
                    ['Cuando era pequeño, ___ en un pueblo.', ['vivía', 'vivo', 'viviré'], 'Par ierasto pagātnē stāsta ar imperfecto: vivía.'],
                    ['Mi coche es ___ rápido que el tuyo.', ['más', 'muy', 'tan'], 'Pārākā pakāpe: más … que. Vārds tan prasītu como.'],
                    ['— ¿Qué haces? — ___', ['Estoy leyendo un libro.', 'Soy leyendo un libro.', 'Estoy leer un libro.'], 'To, kas notiek tieši tagad, izsaka ar estar + ģerundiju: estoy leyendo.']
                  ] },
                { limenis: 'B1.1', kurss: 'Spāņu valoda B1.1', saite: 'kurss-spanu-b1-1.html',
                  par: 'ceļošana, viedokļa izteikšana un valodas nianses',
                  j: [
                    ['Abrió la puerta ___ para no despertar al bebé.', ['cuidadosamente', 'cuidadosa', 'cuidadoso'], 'Kā atvēra? Vajag apstākļa vārdu: cuidadosa + mente.'],
                    ['¡___! ¡Me duele el pie!', ['Ay', 'Hay', 'Ahí'], '¡Ay! ir sāpju izsauciens, hay — “ir, atrodas”, ahí — “tur”.'],
                    ['No fui a la fiesta ___ estaba enfermo.', ['porque', 'por qué', 'porqué'], 'Porque = “jo, tāpēc ka”. Por qué lieto jautājumā, el porqué ir “iemesls”.'],
                    ['___ importante es llegar a tiempo al aeropuerto.', ['Lo', 'El', 'La'], 'Lo + īpašības vārds = “svarīgākais, tas, kas ir svarīgs”.'],
                    ['Ayer, cuando me llamaste, ___.', ['estaba cenando', 'estoy cenando', 'estaré cenando'], 'Darbība, kas pagātnē tobrīd turpinājās: estaba + ģerundijs.']
                  ] },
                { limenis: 'B1.2', kurss: 'Spāņu valoda B1.2', saite: 'kurss-spanu-b1-2.html',
                  par: 'subjunktīvs, nosacījuma izteiksme un stāstu stāstīšana',
                  j: [
                    ['Espero que ___ un buen viaje.', ['tengas', 'tienes', 'tener'], 'Aiz espero que seko subjunktīvs: tengas.'],
                    ['Yo, en tu lugar, ___ con el jefe.', ['hablaría', 'hablé', 'he hablado'], 'Padoms “es tavā vietā…” prasa condicional: hablaría.'],
                    ['Cuando llegamos a la estación, el tren ya ___.', ['había salido', 'ha salido', 'saldrá'], 'Vilciens aizgāja pirms citas pagātnes darbības: pluscuamperfecto.'],
                    ['Cuando ___ a casa, te llamaré.', ['llegue', 'llego', 'llegaré'], 'Cuando par nākotni prasa subjunktīvu: cuando llegue.'],
                    ['No creo que Marta ___ razón.', ['tenga', 'tiene', 'tener'], 'Šaubas (no creo que) prasa subjunktīvu: tenga.']
                  ] }
            ],
            parAugstu: 'Tu tiki galā arī ar B1.2 uzdevumiem. Tas ir augstākais līmenis, ko pašlaik mācām. Ja runājot tomēr vēl aizķeries, B1.2 kurss palīdzēs to nostiprināt.'
        },
        anglu: {
            nosaukums: 'Angļu valoda', lang: 'en', slieksnis: 6,
            bloki: [
                { limenis: 'A1', kurss: 'Angļu valodas pamati A1', saite: 'kurss-anglu-a1.html',
                  par: 'iepazīšanās, tagadne, jautājumi, ģimene un ikdiena',
                  j: [
                    ['Hi! My name ___ Anna.', ['is', 'are', 'am'], 'My name = it, tāpēc is.'],
                    ['She ___ in a hospital.', ['works', 'work', 'working'], 'Aiz he/she/it darbības vārdam tagadnē pievieno -s.'],
                    ['There is ___ apple on the table.', ['an', 'a', 'two'], 'Apple sākas ar patskaņa skaņu, tāpēc an.'],
                    ['___ you like coffee?', ['Do', 'Are', 'Does'], 'Jautājumu ar like veido ar do, bet does lieto ar he/she/it.'],
                    ['I ___ go to work by car. I don\'t have a car!', ['never', 'always', 'usually'], 'Never = nekad. Citas atbildes neder pēc jēgas.'],
                    ['This is my brother. ___ name is Tom.', ['His', 'He', 'Him'], '“Viņa vārds” = his name.'],
                    ['— Where are you from? — ___', ['I\'m from Latvia.', 'I from Latvia.', 'I\'m Latvia.'], 'Vajag gan darbības vārdu (am), gan from.']
                  ] },
                { limenis: 'A2', kurss: 'Angļu valodas pamati A2', saite: 'kurss-anglu-a2.html',
                  par: 'pagātne, Present Perfect, salīdzināšana un nākotnes plāni',
                  j: [
                    ['We ___ to London last summer.', ['went', 'go', 'have gone'], 'Last summer ir pabeigts laiks pagātnē: Past Simple, go → went.'],
                    ['Have you ever ___ sushi?', ['eaten', 'ate', 'eat'], 'Present Perfect: have + trešā forma (eat – ate – eaten).'],
                    ['Take an umbrella! It ___ right now.', ['is raining', 'rains', 'rain'], 'Right now prasa Present Continuous: is raining.'],
                    ['This hotel is ___ than the other one.', ['cheaper', 'more cheap', 'cheapest'], 'Īsiem īpašības vārdiem pārākā pakāpe ir ar -er: cheaper than.'],
                    ['I ___ a shower when the phone rang.', ['was having', 'am having', 'have'], 'Darbība turpinājās, kad kaut kas notika: Past Continuous.'],
                    ['How ___ sugar do you want?', ['much', 'many', 'lots'], 'Sugar nav skaitāms, tāpēc how much.'],
                    ['Look at those clouds! It ___ rain.', ['is going to', 'is going', 'goes to'], 'Kad redzam pazīmes, ka kas notiks: is going to.']
                  ] }
            ],
            parAugstu: 'Tu tiki galā arī ar A2 uzdevumiem, tātad pamati ir stabili. Tas ir augstākais angļu valodas līmenis, ko pašlaik mācām. Ja runājot tomēr vēl aizķeries, A2 kurss palīdzēs to nostiprināt.'
        }
    };

    var sakne = document.getElementById('limena-tests');
    if (!sakne) return;
    var tests = null, atslega = '', bloks = 0, nr = 0, atbildes = [], seciba = [];

    function el(tags, klase, teksts) {
        var e = document.createElement(tags);
        if (klase) e.className = klase;
        if (teksts !== undefined) e.textContent = teksts;
        return e;
    }
    function poga(klase, teksts, darbiba) {
        var b = el('button', klase, teksts);
        b.type = 'button';
        b.addEventListener('click', darbiba);
        return b;
    }
    function sajaukt(m) {
        m = m.slice();
        for (var i = m.length - 1; i > 0; i--) {
            var k = Math.floor(Math.random() * (i + 1)), t = m[i];
            m[i] = m[k]; m[k] = t;
        }
        return m;
    }
    function pareizi(b) {
        return tests.bloki[b].j.filter(function (j, i) { return atbildes[b][i] === j[1][0]; }).length;
    }
    // Rāda jaunu skatu un pārceļ fokusu uz tā virsrakstu (klaviatūrai un ekrāna lasītājam)
    function radit(mezgli, fokuss) {
        sakne.textContent = '';
        mezgli.forEach(function (m) { sakne.appendChild(m); });
        if (!fokuss) return;
        fokuss.tabIndex = -1;
        fokuss.focus({ preventScroll: true });
        var augsa = sakne.getBoundingClientRect().top;
        if (augsa < 80 || augsa > window.innerHeight * 0.6) window.scrollBy(0, augsa - 100);
    }

    function izvele(fokuss) {
        tests = null;
        var h = el('h2', 'lt-virsraksts', 'Kuru valodu pārbaudīsim?');
        var r = el('div', 'lt-valodas');
        [['spanu', 'A1 – B1.2', 'līdz 20 jautājumiem'], ['anglu', 'A1 – A2', 'līdz 14 jautājumiem']].forEach(function (v) {
            var b = poga('lt-valoda', undefined, function () { sakt(v[0]); });
            b.appendChild(el('strong', '', TESTI[v[0]].nosaukums));
            b.appendChild(el('span', '', v[1] + ' · ' + v[2]));
            r.appendChild(b);
        });
        radit([h, r], fokuss ? h : null);
    }

    function sakt(v) {
        atslega = v; tests = TESTI[v]; bloks = 0; nr = 0;
        atbildes = tests.bloki.map(function () { return []; });
        seciba = tests.bloki.map(function (b) { return b.j.map(function (j) { return sajaukt(j[1]); }); });
        jautajums();
    }

    function jautajums() {
        var b = tests.bloki[bloks], j = b.j[nr];
        var galva = el('div', 'lt-galva');
        galva.appendChild(el('span', 'mat-limenis', b.limenis));
        galva.appendChild(el('span', 'lt-skaits', tests.nosaukums + ' · ' + (nr + 1) + '. jautājums no ' + b.j.length));
        var josla = el('div', 'lt-josla');
        josla.setAttribute('aria-hidden', 'true');
        b.j.forEach(function (x, i) { josla.appendChild(el('i', i < nr ? 'ir' : i === nr ? 'sis' : '')); });

        var h = el('h2', 'lt-jautajums');
        h.lang = tests.lang;
        j[0].split('___').forEach(function (dala, i) {
            if (i) {
                var tukss = el('span', 'lt-tukss');
                tukss.appendChild(el('span', 'sr-only', '…'));
                h.appendChild(tukss);
            }
            h.appendChild(document.createTextNode(dala));
        });

        var saraksts = el('div', 'lt-atbildes');
        seciba[bloks][nr].forEach(function (a) {
            var p = poga('lt-atbilde', a, function () { atbildet(a); });
            p.lang = tests.lang;
            if (atbildes[bloks][nr] === a) p.classList.add('izveleta');
            saraksts.appendChild(p);
        });
        saraksts.appendChild(poga('lt-atbilde lt-atbilde--nezinu', 'Nezinu', function () { atbildet(''); }));

        var apaksa = el('div', 'lt-apaksa');
        apaksa.appendChild(nr > 0
            ? poga('mat-poga-maza', 'Iepriekšējais jautājums', function () { nr--; jautajums(); })
            : poga('mat-poga-maza', 'Cita valoda', function () { izvele(true); }));
        radit([galva, josla, h, saraksts, apaksa], h);
    }

    function atbildet(a) {
        atbildes[bloks][nr] = a;
        var b = tests.bloki[bloks];
        if (nr + 1 < b.j.length) { nr++; jautajums(); return; }
        if (pareizi(bloks) >= tests.slieksnis && bloks + 1 < tests.bloki.length) { bloks++; nr = 0; jautajums(); return; }
        rezultats();
    }

    function rezultats() {
        var viss = pareizi(bloks) >= tests.slieksnis; // izturēts arī pēdējais bloks
        var b = tests.bloki[bloks];
        var h = el('h2', 'lt-virsraksts', viss ? 'Tu jau proti ' + b.limenis + ' vielu!' : 'Iesakām sākt ar ' + b.limenis);
        var teksts = viss ? tests.parAugstu
            : bloks === 0 ? 'Sāc no paša sākuma: tur ir ' + b.par + '. Priekšzināšanas nav vajadzīgas.'
            : tests.bloki[bloks - 1].limenis + ' viela tev jau ir zināma. Nākamais solis: ' + b.par + '.';
        var p = el('p', 'lt-teksts', teksts);

        var kapnes = el('ol', 'lt-kapnes');
        tests.bloki.forEach(function (x, i) {
            var stav = i > bloks ? '' : pareizi(i) >= tests.slieksnis ? 'ir' : 'sis';
            var li = el('li', stav);
            li.appendChild(el('b', '', x.limenis));
            li.appendChild(el('span', '', i > bloks ? 'nav pārbaudīts' : pareizi(i) + ' no ' + x.j.length));
            kapnes.appendChild(li);
        });

        var pogas = el('div', 'lt-pogas');
        var kurss = el('a', 'btn-cta', 'Apskatīt kursu ' + b.limenis);
        kurss.href = b.saite;
        pogas.appendChild(kurss);
        pogas.appendChild(poga('btn-secondary', 'Pildīt vēlreiz', function () { sakt(atslega); }));
        pogas.appendChild(poga('btn-secondary', 'Cita valoda', function () { izvele(true); }));

        var mezgli = [h, p, kapnes, pogas];
        var kludas = [];
        for (var i = 0; i <= bloks; i++) {
            tests.bloki[i].j.forEach(function (j, k) { if (atbildes[i][k] !== j[1][0]) kludas.push([j, atbildes[i][k]]); });
        }
        if (kludas.length) {
            var d = el('details', 'atbildes lt-kludas');
            d.appendChild(el('summary', '', 'Ko vēl atkārtot (' + kludas.length + ')'));
            var ul = el('ul');
            kludas.forEach(function (x) {
                var j = x[0], li = el('li');
                var t = el('strong', '', j[0].replace('___', j[1][0]));
                t.lang = tests.lang;
                li.appendChild(t);
                li.appendChild(el('span', '', (x[1] ? 'Tava atbilde: ' + x[1].replace(/\.$/, '') + '. ' : '') + j[2]));
                ul.appendChild(li);
            });
            d.appendChild(ul);
            mezgli.push(d);
        } else {
            mezgli.push(el('p', 'lt-teksts', 'Un neviena kļūda. Lieliski!'));
        }
        mezgli.push(el('p', 'lt-piezime', 'Tests pārbauda gramatiku un lasīšanu, nevis runāšanu, tāpēc rezultāts ir ieteikums. Ja šaubies starp diviem līmeņiem, izvēlies zemāko.'));
        radit(mezgli, h);
    }

    var valoda = /[?&]valoda=(spanu|anglu)\b/.exec(location.search);
    if (valoda) sakt(valoda[1]); else izvele(false);
})();
