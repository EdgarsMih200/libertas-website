// Līmeņa tests "Kāds ir mans līmenis?" (materiali-limena-tests.html). Viss notiek pārlūkā, atbildes nekur nesūta.
// Jautājumi sakārtoti blokos pēc mūsu kursu programmām, 20 katrā līmenī. Divi režīmi:
//  1) izvēlēts līmenis: visi 20 jautājumi jauktā secībā; GATAVS un vairāk pareizi = var kāpt augstāk, zem VAJI = labāk sākt zemāk;
//  2) ātrais tests (līmenis nav zināms): no katra līmeņa pirmie `atri` jautājumi, kāpj augstāk, kamēr pareizo ir vismaz `slieksnis`.
// Pareizā atbilde datos vienmēr ir pirmā, ekrānā secību sajauc.
(function () {
    var TESTI = {
        spanu: {
            nosaukums: 'Spāņu valoda', lang: 'es', atri: 5, slieksnis: 4,
            bloki: [
                { limenis: 'A1', kurss: 'Spāņu valodas pamati A1', saite: 'kurss-spanu-a1.html',
                  par: 'iepazīšanās, artikuli, tagadne, ģimene un ēdieni',
                  j: [
                    ['Hola, me ___ Laura.', ['llamo', 'llama', 'llamas'], '“Mani sauc” = me llamo. Forma llamo pieder pie yo (es).'],
                    ['Riga ___ en Letonia.', ['está', 'es', 'hay'], 'Atrašanās vietu izsaka ar estar: está en…'],
                    ['___ casas son muy grandes.', ['Las', 'Los', 'La'], 'Casa ir sieviešu dzimtē, un šeit ir daudzskaitlis, tāpēc las.'],
                    ['Me ___ las aceitunas.', ['gustan', 'gusta', 'gusto'], 'Garšo vairākas lietas (las aceitunas), tāpēc gustan.'],
                    ['— ¿Cuántos años tienes? — ___', ['Tengo treinta años.', 'Soy treinta años.', 'Estoy treinta años.'], 'Spāniski gadi “ir” ar darbības vārdu tener: tengo … años.'],
                    ['¿De dónde ___ tú?', ['eres', 'es', 'soy'], 'Ser formas: yo soy, tú eres, él/ella es.'],
                    ['Mi hermana ___ médica.', ['es', 'está', 'tiene'], 'Profesiju izsaka ar ser: es médica.'],
                    ['Nosotros ___ español en casa.', ['hablamos', 'habláis', 'hablan'], 'Nosotros forma ar -ar darbības vārdiem beidzas ar -amos.'],
                    ['___ problema es muy grande.', ['El', 'La', 'Los'], 'Problema beidzas ar -a, bet ir vīriešu dzimtē: el problema.'],
                    ['Tengo tres ___.', ['perros', 'perro', 'perra'], 'Aiz skaitļa tres vajag daudzskaitli: perros.'],
                    ['Hoy es lunes. Mañana es ___.', ['martes', 'miércoles', 'domingo'], 'Lunes ir pirmdiena, martes — otrdiena.'],
                    ['Son las dos y ___. (2:30)', ['media', 'cuarto', 'menos'], '“Pusstunda” pulksteņa laikā = y media.'],
                    ['Yo no ___ carne, soy vegetariano.', ['como', 'come', 'comes'], 'Yo forma no comer ir como.'],
                    ['¿___ te llamas?', ['Cómo', 'Qué', 'Quién'], '“Kā tevi sauc?” = ¿Cómo te llamas?'],
                    ['¿___ cuesta el café?', ['Cuánto', 'Cuántos', 'Quién'], 'Cenu jautā ar ¿Cuánto cuesta?'],
                    ['Esta es mi madre y este es ___ padre.', ['mi', 'mis', 'me'], '“Mans” vienskaitlī = mi, daudzskaitlī — mis.'],
                    ['La camisa es ___.', ['roja', 'rojo', 'rojas'], 'Īpašības vārds saskan ar lietvārdu: la camisa roja.'],
                    ['En la mesa ___ dos vasos.', ['hay', 'están', 'son'], 'Kad pasaka, kas kaut kur ir (bez noteiktā artikula), lieto hay.'],
                    ['El hijo de mi hermana es mi ___.', ['sobrino', 'primo', 'tío'], 'Māsas dēls ir sobrino. Primo ir brālēns, tío — onkulis.'],
                    ['A Ana ___ gustan los gatos.', ['le', 'la', 'se'], 'Ar gustar lieto me, te, le, nos, os, les: a Ana le gustan.']
                  ] },
                { limenis: 'A2', kurss: 'Spāņu valodas pamati A2', saite: 'kurss-spanu-a2.html',
                  par: 'pagātnes laiki, salīdzināšana, iepirkšanās un plāni',
                  j: [
                    ['Esta mañana ___ café con mi hermana.', ['he tomado', 'he tomando', 'ha tomado'], 'Saliktā tagadne: he + tomado. Forma he pieder pie yo, ha — pie él/ella.'],
                    ['Ayer ___ al cine con Ana.', ['fui', 'voy', 'iré'], 'Ayer (vakar) prasa pagātni: ir → fui.'],
                    ['Cuando era pequeño, ___ en un pueblo.', ['vivía', 'vivo', 'viviré'], 'Par ierasto pagātnē stāsta ar imperfecto: vivía.'],
                    ['Mi coche es ___ rápido que el tuyo.', ['más', 'muy', 'tan'], 'Pārākā pakāpe: más … que. Vārds tan prasītu como.'],
                    ['— ¿Qué haces? — ___', ['Estoy leyendo un libro.', 'Soy leyendo un libro.', 'Estoy leer un libro.'], 'To, kas notiek tieši tagad, izsaka ar estar + ģerundiju: estoy leyendo.'],
                    ['¿Has ___ alguna vez en México?', ['estado', 'estando', 'estar'], 'Saliktā tagadne: has + divdabis estado.'],
                    ['Todavía no he ___ la carta.', ['escrito', 'escribido', 'escribiendo'], 'Escribir divdabis ir neregulārs: escrito.'],
                    ['El sábado pasado yo ___ una camisa nueva.', ['compré', 'compro', 'compraré'], 'El sábado pasado ir pabeigts laiks pagātnē: indefinido compré.'],
                    ['Yo ___ a las siete todos los días.', ['me levanto', 'levanto', 'se levanta'], '“Celties” ir atgriezenisks: levantarse → me levanto.'],
                    ['Mañana ___ a visitar a mis abuelos.', ['voy', 'fui', 'he ido'], 'Tuvā nākotne: ir a + nenoteiksme, voy a visitar.'],
                    ['Este restaurante es tan bueno ___ el otro.', ['como', 'que', 'de'], 'Vienādība: tan … como.'],
                    ['Es la ciudad ___ bonita de España.', ['más', 'muy', 'mejor'], 'Vispārākā pakāpe: la más bonita de…'],
                    ['No tengo dinero, ___ no puedo comprar el coche.', ['así que', 'pero', 'porque'], 'Así que = “tāpēc”, tas ievada sekas.'],
                    ['Voy al trabajo ___ autobús.', ['en', 'con', 'a'], 'Transportlīdzekli izsaka ar en: en autobús, en tren.'],
                    ['Este regalo es ___ ti.', ['para', 'en', 'a'], 'Saņēmēju izsaka ar para: para ti.'],
                    ['Hoy ___ mucho frío.', ['hace', 'es', 'está'], 'Laikapstākļi: hace frío, hace calor, hace sol.'],
                    ['— ¿Tienes las llaves? — Sí, ___ tengo.', ['las', 'los', 'les'], 'Las llaves ir sieviešu dzimtē daudzskaitlī, tāpēc las.'],
                    ['Antes yo ___ mucho café, pero ahora no.', ['bebía', 'bebo', 'beberé'], 'Agrāku paradumu izsaka ar imperfecto: bebía.'],
                    ['El año que viene ___ en otra ciudad.', ['viviré', 'viví', 'vivía'], 'El año que viene = nākamgad, tāpēc nākotne: viviré.'],
                    ['Tu idea es buena, pero la mía es ___.', ['mejor', 'más bien', 'muy mejor'], 'Bueno pārākā pakāpe ir neregulāra: mejor.']
                  ] },
                { limenis: 'B1.1', kurss: 'Spāņu valoda B1.1', saite: 'kurss-spanu-b1-1.html',
                  par: 'ceļošana, viedokļa izteikšana un valodas nianses',
                  j: [
                    ['Abrió la puerta ___ para no despertar al bebé.', ['cuidadosamente', 'cuidadosa', 'cuidadoso'], 'Kā atvēra? Vajag apstākļa vārdu: cuidadosa + mente.'],
                    ['¡___! ¡Me duele el pie!', ['Ay', 'Hay', 'Ahí'], '¡Ay! ir sāpju izsauciens, hay — “ir, atrodas”, ahí — “tur”.'],
                    ['No fui a la fiesta ___ estaba enfermo.', ['porque', 'por qué', 'porqué'], 'Porque = “jo, tāpēc ka”. Por qué lieto jautājumā, el porqué ir “iemesls”.'],
                    ['___ importante es llegar a tiempo al aeropuerto.', ['Lo', 'El', 'La'], 'Lo + īpašības vārds = “svarīgākais, tas, kas ir svarīgs”.'],
                    ['Ayer, cuando me llamaste, ___.', ['estaba cenando', 'estoy cenando', 'estaré cenando'], 'Darbība, kas pagātnē tobrīd turpinājās: estaba + ģerundijs.'],
                    ['¿___ no viniste ayer?', ['Por qué', 'Porque', 'Porqué'], 'Jautājumā raksta atsevišķi un ar uzsvaru: ¿Por qué…?'],
                    ['Nadie entiende el ___ de su decisión.', ['porqué', 'porque', 'por qué'], 'El porqué ir lietvārds: “iemesls”.'],
                    ['Deja la maleta ___, al lado de la puerta.', ['ahí', 'hay', 'ay'], 'Ahí = “tur”. Hay = “ir, atrodas”, ¡ay! ir izsauciens.'],
                    ['En este hotel no ___ piscina.', ['hay', 'ahí', 'ay'], 'Hay = “ir, atrodas”.'],
                    ['Mañana a las ocho ya ___ del trabajo.', ['habré salido', 'había salido', 'salí'], 'Darbība būs pabeigta līdz brīdim nākotnē: saliktā nākotne habré salido.'],
                    ['Lo explicó todo ___ y con paciencia.', ['claramente', 'clara', 'claros'], 'Kā paskaidroja? Vajag apstākļa vārdu: clara + mente.'],
                    ['Una mujer de Brasil es ___.', ['brasileña', 'brasilesa', 'brasiliana'], 'Brazīliete spāniski ir brasileña.'],
                    ['Quiero ___ una habitación doble para dos noches.', ['reservar', 'facturar', 'embarcar'], 'Reservar = rezervēt. Facturar ir nodot bagāžu, embarcar — kāpt lidmašīnā.'],
                    ['En el aeropuerto hay que ___ la maleta grande.', ['facturar', 'reservar', 'embarazar'], 'Facturar = nodot bagāžu. Un embarazar nozīmē pavisam ko citu: padarīt grūtnieci!'],
                    ['Algo que no es posible es ___.', ['imposible', 'desposible', 'inposible'], 'Pirms p priedēklis in- kļūst par im-: imposible.'],
                    ['___ que más me gusta de la serie es la música.', ['Lo', 'Un', 'Esto'], 'Lo que = “tas, kas”.'],
                    ['Un billete de ida y ___, por favor.', ['vuelta', 'vuelto', 'volver'], 'Biļete turp un atpakaļ = de ida y vuelta.'],
                    ['¡Socorro! Me han ___ el bolso.', ['robado', 'robando', 'robo'], 'Me han + divdabis: me han robado — man nozaga.'],
                    ['Mientras ___ la película, empezó a llover.', ['estábamos viendo', 'estamos viendo', 'estaremos viendo'], 'Fona darbība, kas pagātnē turpinājās: estábamos + ģerundijs.'],
                    ['¡___ película tan interesante!', ['Qué', 'Cuál', 'Cómo'], 'Izsaukuma teikumā: ¡Qué + lietvārds + tan…!']
                  ] },
                { limenis: 'B1.2', kurss: 'Spāņu valoda B1.2', saite: 'kurss-spanu-b1-2.html',
                  par: 'subjunktīvs, nosacījuma izteiksme un stāstu stāstīšana',
                  j: [
                    ['Espero que ___ un buen viaje.', ['tengas', 'tienes', 'tener'], 'Aiz espero que seko subjunktīvs: tengas.'],
                    ['Yo, en tu lugar, ___ con el jefe.', ['hablaría', 'hablé', 'he hablado'], 'Padoms “es tavā vietā…” prasa condicional: hablaría.'],
                    ['Cuando llegamos a la estación, el tren ya ___.', ['había salido', 'ha salido', 'saldrá'], 'Vilciens aizgāja pirms citas pagātnes darbības: pluscuamperfecto.'],
                    ['Cuando ___ a casa, te llamaré.', ['llegue', 'llego', 'llegaré'], 'Cuando par nākotni prasa subjunktīvu: cuando llegue.'],
                    ['No creo que Marta ___ razón.', ['tenga', 'tiene', 'tener'], 'Šaubas (no creo que) prasa subjunktīvu: tenga.'],
                    ['Ojalá ___ sol mañana.', ['haga', 'hace', 'hará'], 'Aiz ojalá seko subjunktīvs: haga.'],
                    ['Me alegra que ___ aquí conmigo.', ['estés', 'estás', 'estar'], 'Emocijas (me alegra que) prasa subjunktīvu: estés.'],
                    ['Es una pena que Luis no ___ venir.', ['pueda', 'puede', 'poder'], 'Es una pena que + subjunktīvs: pueda.'],
                    ['Creo que Marta ___ razón.', ['tiene', 'tenga', 'tener'], 'Apgalvojošs creo que prasa indikatīvu, bet no creo que — subjunktīvu.'],
                    ['¿___ ayudarme, por favor?', ['Podría', 'Pudo', 'Ha podido'], 'Pieklājīgs lūgums: condicional podría.'],
                    ['Señor García, ___ la puerta, por favor.', ['cierre', 'cierras', 'cerró'], 'Pavēles izteiksme ar usted: cierre.'],
                    ['De niño, un día ___ de la bicicleta y me rompí el brazo.', ['me caí', 'me caía', 'me caigo'], 'Vienreizējs notikums stāstā: indefinido me caí.'],
                    ['___ las diez cuando sonó el teléfono.', ['Eran', 'Fueron', 'Son'], 'Pulksteņa laiku pagātnē izsaka ar imperfecto: eran las diez.'],
                    ['No me iré hasta que ___ el trabajo.', ['termine', 'termino', 'terminaré'], 'Hasta que par nākotni prasa subjunktīvu: termine.'],
                    ['No conozco a nadie que ___ japonés.', ['hable', 'habla', 'hablar'], 'Runa par kādu, kura, iespējams, nav: subjunktīvs hable.'],
                    ['Yo nunca ___ el mar antes de aquel viaje.', ['había visto', 'he visto', 'veré'], 'Pirms citas pagātnes darbības: pluscuamperfecto había visto.'],
                    ['En esta tienda ___ productos ecológicos.', ['se venden', 'se vende', 'se vendiendo'], 'Pasīvs ar se saskan ar lietvārdu: se venden productos.'],
                    ['Esta película es ___: me encantó.', ['buenísima', 'muy buenísima', 'más buenísima'], 'Forma ar -ísimo jau nozīmē “ļoti”, tāpēc muy un más nevajag.'],
                    ['Cada vez hay ___ gente que recicla.', ['más', 'muy', 'mucho'], 'Cada vez más = “arvien vairāk”.'],
                    ['Quiero que me ___ la verdad.', ['digas', 'dices', 'decir'], 'Vēlēšanās par citu cilvēku: querer que + subjunktīvs.']
                  ] }
            ],
            parAugstu: 'Tu tiki galā arī ar B1.2 uzdevumiem. Tas ir augstākais līmenis, ko pašlaik mācām. Ja runājot tomēr vēl aizķeries, B1.2 kurss palīdzēs to nostiprināt.'
        },
        anglu: {
            nosaukums: 'Angļu valoda', lang: 'en', atri: 7, slieksnis: 6,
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
                    ['— Where are you from? — ___', ['I\'m from Latvia.', 'I from Latvia.', 'I\'m Latvia.'], 'Vajag gan darbības vārdu (am), gan from.'],
                    ['They ___ students.', ['are', 'is', 'am'], 'To be formas: I am, he/she is, they are.'],
                    ['I have two ___.', ['children', 'childs', 'child'], 'Child daudzskaitlis ir neregulārs: children.'],
                    ['He ___ like fish.', ['doesn\'t', 'don\'t', 'isn\'t'], 'Noliegums ar he/she/it: doesn\'t + darbības vārds.'],
                    ['— ___ is your birthday? — In May.', ['When', 'Where', 'Who'], 'When = “kad”.'],
                    ['I get up ___ seven o\'clock.', ['at', 'on', 'in'], 'Pulksteņa laiku izsaka ar at.'],
                    ['My mother\'s sister is my ___.', ['aunt', 'uncle', 'cousin'], 'Mammas māsa ir aunt — tante.'],
                    ['We live in Riga. This is ___ house.', ['our', 'us', 'we'], '“Mūsu” = our.'],
                    ['___ sun is very hot today.', ['The', 'A', 'An'], 'Saule ir tikai viena, tāpēc the sun.'],
                    ['Today is Tuesday. Tomorrow is ___.', ['Wednesday', 'Thursday', 'Monday'], 'Tuesday ir otrdiena, Wednesday — trešdiena.'],
                    ['I can\'t read this. Where are my ___?', ['glasses', 'gloves', 'shoes'], 'Glasses = brilles.'],
                    ['Lucía is from Spain. She is ___.', ['Spanish', 'Spain', 'English'], 'Valsts ir Spain, tautība — Spanish.'],
                    ['I ___ tired. I want to sleep.', ['am', 'have', 'do'], 'Sajūtas izsaka ar to be: I am tired.'],
                    ['Go straight and then turn ___.', ['left', 'straight', 'next'], 'Turn left = pagriezies pa kreisi.']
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
                    ['Look at those clouds! It ___ rain.', ['is going to', 'is going', 'goes to'], 'Kad redzam pazīmes, ka kas notiks: is going to.'],
                    ['She ___ her keys yesterday.', ['lost', 'loses', 'has lost'], 'Yesterday prasa Past Simple: lose → lost.'],
                    ['I have lived here ___ 2020.', ['since', 'for', 'ago'], 'Since norāda sākuma brīdi, for — ilgumu.'],
                    ['I was tired, ___ I went to bed early.', ['so', 'because', 'but'], 'So = “tāpēc”, tas ievada sekas.'],
                    ['There aren\'t ___ eggs in the fridge.', ['any', 'some', 'much'], 'Noliegumā lieto any. Much neder, jo olas var saskaitīt.'],
                    ['This is the ___ film I have ever seen.', ['best', 'better', 'good'], 'Vispārākā pakāpe: good – better – the best.'],
                    ['The phone is ringing. OK, I ___ it!', ['will answer', 'am answer', 'answered'], 'Lēmumu, ko pieņem tieši tagad, izsaka ar will.'],
                    ['I looked at ___ in the mirror.', ['myself', 'my', 'I'], '“Uz sevi” = at myself.'],
                    ['___ you see Tom yesterday?', ['Did', 'Do', 'Were'], 'Jautājumu pagātnē veido ar did.'],
                    ['We didn\'t ___ anything at the market.', ['buy', 'bought', 'buying'], 'Aiz didn\'t darbības vārds ir pamatformā: buy.'],
                    ['My birthday is ___ 5 May.', ['on', 'in', 'at'], 'Datumu izsaka ar on, mēnesi — ar in.'],
                    ['___ a lot of snow here every winter.', ['There is', 'It is', 'There are'], '“Ir, atrodas” = there is. Snow nav skaitāms, tāpēc vienskaitlis.'],
                    ['My bag is as big ___ yours.', ['as', 'than', 'that'], 'Vienādība: as … as.'],
                    ['At eight o\'clock last night we ___ dinner.', ['were having', 'are having', 'have had'], 'Darbība turpinājās noteiktā brīdī pagātnē: Past Continuous.']
                  ] }
            ],
            parAugstu: 'Tu tiki galā arī ar A2 uzdevumiem, tātad pamati ir stabili. Tas ir augstākais angļu valodas līmenis, ko pašlaik mācām. Ja runājot tomēr vēl aizķeries, A2 kurss palīdzēs to nostiprināt.'
        }
    };

    var sakne = document.getElementById('limena-tests');
    if (!sakne) return;
    var GATAVS = 16, VAJI = 8;
    var tests = null, atslega = '', limenis = -1; // limenis = izvēlētā bloka nr. vai -1 (ātrais tests)
    var bloki = [], bloks = 0, nr = 0, atbildes = [], seciba = [];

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
        return bloki[b].j.filter(function (j, i) { return atbildes[b][i] === j[1][0]; }).length;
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
        [['spanu', 'A1 – B1.2', '4 līmeņi'], ['anglu', 'A1 – A2', '2 līmeņi']].forEach(function (v) {
            var b = poga('lt-valoda', undefined, function () { limenaIzvele(v[0]); });
            b.appendChild(el('strong', '', TESTI[v[0]].nosaukums));
            b.appendChild(el('span', '', v[1] + ' · ' + v[2]));
            r.appendChild(b);
        });
        radit([h, r], fokuss ? h : null);
    }

    function limenaIzvele(v) {
        atslega = v; tests = TESTI[v];
        var h = el('h2', 'lt-virsraksts', tests.nosaukums + ': kuru līmeni pārbaudīsim?');
        var r = el('div', 'lt-valodas');
        tests.bloki.forEach(function (x, i) {
            var b = poga('lt-valoda', undefined, function () { sakt(v, i); });
            b.appendChild(el('strong', '', x.limenis));
            b.appendChild(el('span', '', x.par.charAt(0).toUpperCase() + x.par.slice(1)));
            b.appendChild(el('span', '', x.j.length + ' jautājumi'));
            r.appendChild(b);
        });
        var nez = poga('lt-valoda lt-valoda--nezinu', undefined, function () { sakt(v, -1); });
        nez.appendChild(el('strong', '', 'Nezinu savu līmeni'));
        nez.appendChild(el('span', '', 'Ātrais tests: pa ' + tests.atri + ' jautājumiem no katra līmeņa, kamēr vien tev veicas'));
        r.appendChild(nez);
        var apaksa = el('div', 'lt-apaksa');
        apaksa.appendChild(poga('mat-poga-maza', 'Cita valoda', function () { izvele(true); }));
        radit([h, r, apaksa], h);
    }

    function sakt(v, lim) {
        atslega = v; tests = TESTI[v]; limenis = lim; bloks = 0; nr = 0;
        // bloka kopija ar šī mēģinājuma jautājumiem
        function bloksAr(x, j) { return { limenis: x.limenis, saite: x.saite, par: x.par, j: j }; }
        bloki = lim >= 0 ? [bloksAr(tests.bloki[lim], sajaukt(tests.bloki[lim].j))]
            : tests.bloki.map(function (x) { return bloksAr(x, x.j.slice(0, tests.atri)); });
        atbildes = bloki.map(function () { return []; });
        seciba = bloki.map(function (b) { return b.j.map(function (j) { return sajaukt(j[1]); }); });
        jautajums();
    }

    function jautajums() {
        var b = bloki[bloks], j = b.j[nr];
        var galva = el('div', 'lt-galva');
        galva.appendChild(el('span', 'mat-limenis', b.limenis));
        galva.appendChild(el('span', 'lt-skaits', tests.nosaukums + ' · ' + (nr + 1) + '. jautājums no ' + b.j.length));
        var josla = el('div', 'lt-josla');
        josla.setAttribute('aria-hidden', 'true');
        b.j.forEach(function (x, i) { josla.appendChild(el('i', i < nr ? 'ir' : i === nr ? 'sis' : '')); });

        var h = el('h2', 'lt-jautajums');
        h.lang = tests.lang;
        // tukšā vieta kopā ar blakus pieturzīmēm (¿ ¡ , . ?), lai tās nepārlec jaunā rindā
        var d = /^(.*?)([¿¡]?)___([.,?!:;]*)(.*)$/.exec(j[0]);
        var kopa = el('span', 'lt-kopa'), tukss = el('span', 'lt-tukss');
        tukss.appendChild(el('span', 'sr-only', '…'));
        kopa.appendChild(document.createTextNode(d[2]));
        kopa.appendChild(tukss);
        kopa.appendChild(document.createTextNode(d[3]));
        h.appendChild(document.createTextNode(d[1]));
        h.appendChild(kopa);
        h.appendChild(document.createTextNode(d[4]));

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
            : poga('mat-poga-maza', 'Cits līmenis', function () { limenaIzvele(atslega); }));
        radit([galva, josla, h, saraksts, apaksa], h);
    }

    function atbildet(a) {
        atbildes[bloks][nr] = a;
        var b = bloki[bloks];
        if (nr + 1 < b.j.length) { nr++; jautajums(); return; }
        if (limenis < 0 && pareizi(bloks) >= tests.slieksnis && bloks + 1 < bloki.length) { bloks++; nr = 0; jautajums(); return; }
        rezultats();
    }

    // Ātrais tests: iesaka pirmo līmeni, kurā nepietika pareizo atbilžu
    function atraisRezultats() {
        var viss = pareizi(bloks) >= tests.slieksnis; // izturēts arī pēdējais bloks
        var b = bloki[bloks];
        var kapnes = el('ol', 'lt-kapnes');
        bloki.forEach(function (x, i) {
            var li = el('li', i > bloks ? '' : pareizi(i) >= tests.slieksnis ? 'ir' : 'sis');
            li.appendChild(el('b', '', x.limenis));
            li.appendChild(el('span', '', i > bloks ? 'nav pārbaudīts' : pareizi(i) + ' no ' + x.j.length));
            kapnes.appendChild(li);
        });
        return {
            virsraksts: viss ? 'Tu jau proti ' + b.limenis + ' vielu!' : 'Iesakām sākt ar ' + b.limenis,
            teksts: viss ? tests.parAugstu
                : bloks === 0 ? 'Sāc no paša sākuma: tur ir ' + b.par + '. Priekšzināšanas nav vajadzīgas.'
                : bloki[bloks - 1].limenis + ' viela tev jau ir zināma. Nākamais solis: ' + b.par + '.',
            attels: kapnes, kurss: b, talak: bloks
        };
    }

    // Izvēlēts līmenis: 20 jautājumi, ieteikums ir šis, nākamais vai iepriekšējais līmenis
    function limenaRezultats() {
        var sis = tests.bloki[limenis], zem = tests.bloki[limenis - 1], virs = tests.bloki[limenis + 1];
        var n = pareizi(0), kopa = bloki[0].j.length;
        var merogs = el('div', 'lt-merogs');
        merogs.appendChild(el('strong', '', n + ' no ' + kopa));
        var josla = el('span', 'lt-merogs-josla');
        josla.setAttribute('aria-hidden', 'true');
        josla.style.setProperty('--n', (100 * n / kopa) + '%');
        merogs.appendChild(josla);
        if (n >= GATAVS) {
            return {
                virsraksts: sis.limenis + ' viela tev ir zināma!',
                teksts: virs ? 'Vari droši kāpt uz ' + virs.limenis + '. Tur tevi gaida ' + virs.par + '.' : tests.parAugstu,
                attels: merogs, kurss: virs || sis, talak: virs ? limenis + 1 : -1
            };
        }
        if (n < VAJI && zem) {
            return {
                virsraksts: 'Vispirms nostiprini ' + zem.limenis,
                teksts: sis.limenis + ' pagaidām ir par grūtu, un tas ir normāli. Sāc ar ' + zem.limenis + ' vai izpildi tā testu, lai pārliecinātos.',
                attels: merogs, kurss: zem, talak: limenis - 1
            };
        }
        return {
            virsraksts: sis.limenis + ' kurss tev būs īstajā vietā',
            teksts: (n < VAJI ? 'Priekšzināšanas nav vajadzīgas. Kursā apgūsi: ' : 'Daļu jau zini, pārējo apgūsi kursā: ') + sis.par + '.',
            attels: merogs, kurss: sis, talak: -1
        };
    }

    function rezultats() {
        var x = limenis < 0 ? atraisRezultats() : limenaRezultats();
        var h = el('h2', 'lt-virsraksts', x.virsraksts);
        var pogas = el('div', 'lt-pogas');
        var kurss = el('a', 'btn-cta', 'Apskatīt kursu ' + x.kurss.limenis);
        kurss.href = x.kurss.saite;
        pogas.appendChild(kurss);
        if (x.talak >= 0) {
            pogas.appendChild(poga('btn-secondary', tests.bloki[x.talak].limenis + ' tests: 20 jautājumi', function () { sakt(atslega, x.talak); }));
        }
        pogas.appendChild(poga('btn-secondary', 'Pildīt vēlreiz', function () { sakt(atslega, limenis); }));
        pogas.appendChild(poga('btn-secondary', 'Cits līmenis', function () { limenaIzvele(atslega); }));

        var mezgli = [h, el('p', 'lt-teksts', x.teksts), x.attels, pogas];
        var kludas = [];
        for (var i = 0; i <= bloks; i++) {
            bloki[i].j.forEach(function (j, k) { if (atbildes[i][k] !== j[1][0]) kludas.push([j, atbildes[i][k]]); });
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

    // ?valoda=spanu|anglu atver līmeņa izvēli, ar &limenis=a1|a2|b1.1|b1.2 vai &limenis=atrais sāk uzreiz
    var valoda = /[?&]valoda=(spanu|anglu)\b/.exec(location.search);
    var lim = /[?&]limenis=([a-z0-9.]+)/i.exec(location.search);
    if (!valoda) { izvele(false); return; }
    var nrs = lim ? TESTI[valoda[1]].bloki.map(function (b) { return b.limenis.toLowerCase(); }).indexOf(lim[1].toLowerCase()) : -1;
    if (nrs >= 0 || (lim && lim[1] === 'atrais')) sakt(valoda[1], nrs); else limenaIzvele(valoda[1]);
})();
