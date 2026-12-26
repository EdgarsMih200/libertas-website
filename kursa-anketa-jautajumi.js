// KURSA NOVĒRTĒŠANAS ANKETA — kursi un jautājumi (ES modulis). Izmanto kursa-anketa.js (lapa), admin.js (rezultāti) un worker/kursa-anketa.js (pārbaude).
// Avots: īpašnieka Google anketa «Spāņu valodas pamati (A1)»; tie paši jautājumi tādā pašā secībā. papildus: true = Libertas pielikts jautājums (nav obligāts).
// Tips: 'zvaigznes' | 'skala' (1–5) | 'nps' (0–10) | 'viens' | 'vairaki' | 'matrica' (rindas × opc, atbildes id = <id>_<rinda>) | 'rinda' (īss teksts) | 'teksts'.
// ja(a) — rāda jautājumu tikai, ja atgriež true. Jauns kurss = jauns ieraksts KURSI (saite: /kursa-anketa?k=<id>).
// Publicētiem kursiem nemaini tēmu secību un neizņem tēmas (id = kārtas numurs) — jaunas liec beigās.

export const KURSI = {
  'spain-a1': {
    nosaukums: 'Spāņu valodas pamati (A1)', isais: 'Spāņu A1', nakamais: 'A2', zinasanas: 'spāņu valodas pamatzināšanām',
    temas: ['Alfabēts', 'Lietvārdi', 'Artikuli', 'Vietniekvārdi', 'Iepazīšanās', 'Darbības vārdi', 'Skaitļi', 'Nolieguma un jautājumu teikumi',
      'Virtuve', 'Ģimene un piederības vietniekvārdi', 'Cilvēka ķermenis', 'Pasaule'],
  },
  'spain-a2': {
    nosaukums: 'Spāņu valodas pamati (A2)', isais: 'Spāņu A2', nakamais: 'B1.1', zinasanas: 'spāņu valodas zināšanām',
    temas: ['Darbs, uzņēmējdarbība un CV', 'Saikļi un prievārdi', 'Saliktā tagadne', 'Daba un dzīvnieki; bezpersoniskie darbības vārdi',
      'Laikapstākļi; nenoteiktie īpašības vārdi', 'Mājoklis; ģerundijs un ilgstošā tagadne', 'Iepirkšanās; vienkāršā pagātne',
      'Apstākļa vārdi un salīdzināšana', 'Prievārdi', 'Refleksīvie darbības vārdi', 'Vēlmes un plāni; vienkāršā nākotne',
      'Svētki un tradīcijas; tuvā nākotne', 'Pie ārsta un aptiekā; nepabeigtā pagātne'],
  },
  'spain-b1-1': {
    nosaukums: 'Spāņu valoda (B1.1)', isais: 'Spāņu B1.1', nakamais: 'B1.2', zinasanas: 'spāņu valodas zināšanām',
    temas: ['Izglītība; apstākļa vārdi', 'Kino un mūzika; izsauksmes vārdi', 'Atvaļinājums; saliktā nākotne', 'Lidostā; nākotnes plāni',
      'Literatūra; īpašības vārdu klasifikācija', 'Stacijā; prefiksi un sufiksi', 'Televīzija; ilgstošā pagātne', 'Kontinenti un okeāni; demonīmi',
      'Viesnīcas un naktsmītnes; hay, ahí, ay', 'Ārkārtas situācijas ceļojumā; porque, porqué, por qué', 'Tirgū un lielveikalā; artikuls “lo”',
      'Tehnoloģijas un sociālie tīkli'],
  },
};
export const irKurss = (id) => Object.prototype.hasOwnProperty.call(KURSI, id);

const o = (v, t) => ({ v, t });
const JDN = [o('ja', 'Jā'), o('daleji', 'Daļēji'), o('ne', 'Nē')];

// Sadaļas (viena sadaļa = viens ekrāns)
export function sadalas(kurss) {
  const K = KURSI[kurss];
  return [
    { virsraksts: 'Vispārīgā informācija', jaut: [
      { id: 'kopuma', tips: 'zvaigznes', teksts: `Kā Jūs kopumā vērtējat kursu “${K.nosaukums}”?` },
      { id: 'gaidas', tips: 'viens', teksts: 'Vai kurss atbilda Jūsu sākotnējām gaidām?',
        opc: [o('ja', 'Jā, pilnībā'), o('drizak_ja', 'Drīzāk jā'), o('daleji', 'Daļēji'), o('drizak_ne', 'Drīzāk nē'), o('ne', 'Pilnībā nē')] },
    ] },
    { virsraksts: 'Kursa saturs un tēmas', jaut: [
      { id: 'temas', tips: 'matrica', teksts: 'Novērtējiet, cik noderīgas Jums bija šādas tēmas:', rindas: K.temas,
        opc: [o('loti', 'Ļoti noderīga'), o('drizak', 'Drīzāk noderīga'), o('daleji', 'Daļēji noderīga'), o('drizak_ne', 'Drīzāk nenoderīga'), o('ne', 'Pilnībā nenoderīga')] },
      { id: 'interesantaka', tips: 'rinda', teksts: 'Kura tēma Jums šķita visinteresantākā?' },
      { id: 'sarezgitaka', tips: 'rinda', teksts: 'Kura tēma Jums šķita vissarežģītākā?' },
      { id: 'paplasinat', tips: 'rinda', teksts: 'Vai Jums ir kāds ieteikums tēmu paplašināšanai?' },
    ] },
    { virsraksts: 'Mācību process un pasniedzējs', jaut: [
      { id: 'pasniedzejs', tips: 'zvaigznes', teksts: 'Kā Jūs vērtējat pasniedzēja darbu?' },
      { id: 'skaidroja', tips: 'viens', teksts: 'Vai pasniedzējs skaidroja vielu saprotami un ar piemēriem?', opc: JDN },
      { id: 'jautajumi', tips: 'viens', teksts: 'Vai Jums bija iespēja uzdot jautājumus un saņemt atbildes?',
        opc: [o('vienmer', 'Jā, vienmēr'), o('dazreiz', 'Dažreiz'), o('reti', 'Reti'), o('ne', 'Nē')] },
      { id: 'temps', tips: 'viens', papildus: true, teksts: 'Kā Jūs vērtējat kursa tempu?',
        opc: [o('lens', 'Pārāk lēns'), o('atbilstoss', 'Atbilstošs'), o('atrs', 'Pārāk ātrs')] },
      { id: 'runat', tips: 'viens', papildus: true, teksts: 'Vai nodarbībās bija pietiekami daudz iespēju runāt spāniski?',
        opc: [o('ja', 'Jā, pietiekami'), o('vairak', 'Gribētos vairāk'), o('mazak', 'Gribētos mazāk')] },
      { id: 'materiali', tips: 'skala', papildus: true, teksts: 'Cik noderīgi Jums bija kursa materiāli un mājasdarbi?', galas: ['ļoti nenoderīgi', 'ļoti noderīgi'] },
    ] },
    { virsraksts: 'Tiešsaistes formāts (Google Meet)', jaut: [
      { id: 'meet', tips: 'skala', teksts: 'Cik ērta Jums bija mācīšanās tiešsaistē Google Meet platformā?', galas: ['ļoti neērta', 'ļoti ērta'] },
      { id: 'tehnika', tips: 'viens', teksts: 'Vai tehniskas problēmas traucēja mācību procesu?',
        opc: [o('ne', 'Nē'), o('reti', 'Retos gadījos'), o('biezi', 'Bieži'), o('visu_laiku', 'Visu laiku')] },
    ] },
    { virsraksts: 'Noslēguma darbs', jaut: [
      { id: 'darbs_apjoms', tips: 'viens', teksts: 'Vai noslēguma darbs atbilda kursā apgūtajam vielas apjomam?', opc: JDN },
      { id: 'darbs_grutiba', tips: 'viens', teksts: 'Kā Jūs vērtējat noslēguma darba sarežģītību?',
        opc: [o('viegls', 'Pārāk viegls'), o('atbilstoss', 'Atbilstošs'), o('gruts', 'Pārāk grūts')] },
      { id: 'darbs_laiks', tips: 'rinda', teksts: 'Cik aptuveni laika Jums aizņēma noslēguma darba izpilde?' },
    ] },
    { virsraksts: 'Pašvērtējums', jaut: [
      { id: 'parlieciba', tips: 'viens', teksts: `Cik pārliecināti Jūs jūtaties par savām ${K.zinasanas} pēc kursa pabeigšanas?`,
        opc: [o('ne', 'Nepārliecināts'), o('drizak_ne', 'Drīzāk nepārliecināts'), o('daleji', 'Daļēji pārliecināts'), o('drizak_ja', 'Drīzāk pārliecināts'), o('ja', 'Pilnībā pārliecināts')] },
      { id: 'progress', tips: 'vairaki', papildus: true, teksts: 'Kurās prasmēs Jūs jūtat lielāko progresu?', apaksa: 'Varat izvēlēties vairākas.',
        opc: [o('runasana', 'Runāšana'), o('klausisanas', 'Klausīšanās'), o('lasisana', 'Lasīšana'), o('rakstisana', 'Rakstīšana'), o('gramatika', 'Gramatika'), o('vardi', 'Vārdu krājums')] },
      { id: 'skersli', tips: 'rinda', teksts: 'Novērtējot gūtās zināšanas, kādi varētu būt šķēršļi pilnvērtīgai kursa satura apguvei?' },
      { id: 'turpinat', tips: 'viens', teksts: `Vai Jūs vēlētos turpināt spāņu valodas apguvi nākamajā līmenī (${K.nakamais})?`,
        opc: [o('ja', 'Jā'), o('varbut', 'Varbūt'), o('ne', 'Nē')] },
    ] },
    { virsraksts: 'Ieteikumi un komentāri', jaut: [
      { id: 'patika', tips: 'teksts', teksts: 'Kas Jums kursā patika visvairāk?' },
      { id: 'uzlabot', tips: 'teksts', teksts: 'Ko, Jūsuprāt, varētu uzlabot kursā?' },
      { id: 'komentari', tips: 'teksts', teksts: 'Papildu komentāri vai ieteikumi' },
      { id: 'ieteiktu', tips: 'nps', papildus: true, teksts: 'Cik iespējams, ka Jūs ieteiktu šo kursu draugam vai kolēģim?', galas: ['noteikti nē', 'noteikti jā'] },
    ] },
    { virsraksts: 'Paldies par atgriezeniskās saites sniegšanu!', jaut: [
      { id: 'publicet', tips: 'viens', teksts: 'Vai Jūs piekrītat, ka uzņēmums publicē daļu no Jūsu anketas mājaslapā, atsauksmju sadaļā?', opc: [o('ja', 'Jā'), o('ne', 'Nē')] },
      { id: 'paraksts', tips: 'rinda', papildus: true, teksts: 'Kā parakstīt Jūsu atsauksmi?', ja: (a) => a.publicet === 'ja',
        apaksa: 'Piemēram, vārds. Ja atstāsiet tukšu, atsauksme būs anonīma: “Kursa dalībnieks”.' },
    ] },
  ];
}

// Matricas rindas kā atsevišķi 'viens' jautājumi; nr = kārtas numurs
export function visiJautajumi(kurss) {
  let nr = 0;
  return sadalas(kurss).flatMap((s) => s.jaut).flatMap((q) => {
    nr += 1;
    if (q.tips !== 'matrica') return [{ ...q, nr: nr + '.' }];
    return q.rindas.map((t, i) => ({ id: `${q.id}_${i + 1}`, tips: 'viens', nr: `${nr}.${i + 1}.`, teksts: 'Tēma: ' + t, opc: q.opc }));
  });
}

export const MAX_TEKSTS = 2000;
// Vai atbilde uz jautājumu ir derīga un aizpildīta
export function irAtbilde(q, v) {
  switch (q.tips) {
    case 'zvaigznes': case 'skala': return Number.isInteger(v) && v >= 1 && v <= 5;
    case 'nps': return Number.isInteger(v) && v >= 0 && v <= 10;
    case 'viens': return q.opc.some((x) => x.v === v);
    case 'vairaki': return Array.isArray(v) && v.length > 0 && v.length <= q.opc.length && v.every((x) => q.opc.some((y) => y.v === x));
    default: return typeof v === 'string' && v.trim().length > 0 && v.length <= MAX_TEKSTS;
  }
}
