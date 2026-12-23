/* Stāsta sarunas. Rinda: { k: kurš runā, a: audio fails, es, lv } vai { n: 'stāstītāja teksts' }.
   v = atbilžu varianti (ok = pareizā; atb = ko sarunbiedrs saka uz nepareizo); slept = tulkojumu nerāda, jo par to ir jautājums.
   tad = ko sarunbiedrs atbild uz pareizo; em = emocija virs galvas (sirds, nots, dusmas, sviedri, izsauc).
   Raksturi: Rosa = tenkas un kaķis; Paco = dzied greizi, krāsni sauc Carmen; Lola = kasās ar Paco, bet mīl viņa maizi;
   Marco = kapteinis, kam bail no ūdens. Noslēpums: krāsas pazūd, kad cilvēki nesarunājas (Paco un Lola).
   Pareizo atbildi Empanadillo pasaka skaļi. Valoda: A1, bez pavēles izteiksmes. Kārtība un nosacījumi: spele.js SOLI.
   Audio: python riki/spele-audio.py (balsis pēc k) -> skanas/<a>.mp3 */
window.SPELE.varoni = {
    empa: 'Empanadillo', rosa: 'Rosa', paco: 'Paco', lola: 'Lola', capitan: 'Marco', abuela: 'La abuela'
};
window.SPELE.sarunas = {
    kaste: [
        { n: 'Kastē ir dīvaina ierīce un vēstule no vecmāmiņas.' },
        { k: 'abuela', a: 's-abuela1', es: 'Hola, Empanadillo. Este es mi escáner.', lv: 'Sveiks, Empanadillo! Šis ir mans skeneris.' },
        { k: 'abuela', a: 's-abuela2', es: 'Es viejo, como yo. ¡Pero funciona!', lv: 'Tas ir vecs, tāpat kā es. Bet tas strādā!' },
        { n: '„Atceries: kad cilvēki vairs nesarunājas, vārdi aizmirstas un lietas zaudē krāsu. Skeneris atrod vārdu, un krāsa atgriežas.”' },
        { k: 'abuela', a: 's-abuela3', es: 'Las palabras son colores. ¡Buena suerte!', lv: 'Vārdi ir krāsas. Lai veicas!', em: 'sirds' },
        { n: 'Kurš gan te vairs nesarunājas? To noskaidrosi vēlāk. Vispirms izmēģini skeneri tepat mājās!' }
    ],
    atslega: [
        { n: 'Džinkt! Kaut kas nokrita uz grīdas. Vai tā ir atslēga?' }
    ],
    ara: [
        { n: 'Arī ārā daudz kas ir pelēks. Pie strūklakas stāv kaimiņiene Rosa. Viņa zina visu par visiem, un šodien viņa ir ļoti satraukta.' }
    ],
    rosa: [
        { k: 'rosa', a: 's-rosa1', es: '¡Ay, Empanadillo! ¡Qué desastre!', lv: 'Ai, Empanadillo! Kāda nelaime!', em: 'sviedri' },
        { k: 'rosa', a: 's-rosa2', es: 'Mi gato está gris. ¡Parece una piedra!', lv: 'Mans kaķis ir pelēks. Viņš izskatās pēc akmens!' },
        { k: 'rosa', a: 's-rosa5', es: '¿Y tú? ¿Qué tal?', lv: 'Un tu? Kā klājas?', v: [
            { es: 'Buenas noches.', atb: { k: 'rosa', a: 's-rosa3', es: '¿Buenas noches? ¡Es de día! ¿Tienes sueño?', lv: 'Ar labu nakti? Ir diena! Vai tev nāk miegs?' } },
            { ok: 1, a: 's-empa1', es: 'Muy bien, gracias.', lv: 'Ļoti labi, paldies.' },
            { es: 'Soy una mesa.', atb: { k: 'rosa', a: 's-rosa4', es: '¿Una mesa? ¡Qué mesa tan pequeña!', lv: 'Galds? Cik mazs galds!' } }] },
        { k: 'rosa', a: 's-rosa6', es: '¡Tengo una noticia! ¡Hoy llega tu abuela!', lv: 'Man ir jaunums! Šodien atbrauc tava vecmāmiņa!', em: 'izsauc' },
        { k: 'empa', a: 's-empa2', es: '¿Hoy? ¡Pero todo está gris!', lv: 'Šodien? Bet viss ir pelēks!', em: 'sviedri' },
        { k: 'rosa', a: 's-rosa7', es: 'Tranquilo. Con una tarta, tu abuela es feliz.', lv: 'Mierīgi. Ar torti tava vecmāmiņa ir laimīga.' },
        { k: 'rosa', a: 's-rosa8', es: 'Paco está en la panadería. Pero... es un secreto:', lv: 'Pako ir maiznīcā. Bet… tas ir noslēpums:' },
        { k: 'rosa', a: 's-rosa9', es: '¡Paco no habla con Lola! ¡Y Lola no habla con Paco!', lv: 'Pako nerunā ar Lolu! Un Lola nerunā ar Pako!', em: 'dusmas' },
        { n: 'Vai atceries vecmāmiņas vēstuli? Kad cilvēki vairs nesarunājas, vārdi pazūd… Ej uz maiznīcu! Tā ir māja ar svītraino jumtiņu, pa labi no tavas mājas.' }
    ],
    paco1: [
        { k: 'paco', a: 's-paco2', es: 'La, la, la... ¡Ah! ¡Buenos días! Soy Paco.', lv: 'La, la, la… Ā! Labrīt! Es esmu Pako.', em: 'nots' },
        { k: 'paco', a: 's-paco3', es: 'Y mi horno se llama Carmen.', lv: 'Un manu krāsni sauc Karmena.', em: 'sirds' },
        { k: 'empa', a: 's-empa3', es: 'Hola, Paco. Hola, Carmen.', lv: 'Sveiks, Pako! Sveika, Karmena!' },
        { k: 'empa', a: 's-empa4', es: 'Necesito una tarta para mi abuela.', lv: 'Man vajag torti vecmāmiņai.' },
        { k: 'paco', a: 's-paco4', es: '¡Claro que sí! Pero hay un problema...', lv: 'Protams! Bet ir viena problēma…', em: 'sviedri' },
        { k: 'paco', a: 's-paco5', es: '¿Esto es pan o es un zapato?', lv: 'Vai šī ir maize vai kurpe?' },
        { n: 'Nabaga Pako vairs neatceras, kā sauc viņa preces. Palīdzi viņam ar skeneri, kamēr viņš nav izcepis kurpi!' }
    ],
    paco2: [
        { k: 'paco', a: 's-paco6', es: '¡Pan! ¡Café! ¡Y Carmen está guapa otra vez!', lv: 'Maize! Kafija! Un Karmena atkal ir skaista!', em: 'sirds' },
        { k: 'paco', a: 's-paco10', es: '¡Muchas gracias! ¿Qué quieres?', lv: 'Liels paldies! Ko tu vēlies?', v: [
            { es: 'Quiero un horno, por favor.', atb: { k: 'paco', a: 's-paco7', es: '¿Mi Carmen? ¡No, no, no! ¡Carmen es mi amiga!', lv: 'Manu Karmenu? Nē, nē, nē! Karmena ir mana draudzene!', em: 'dusmas' } },
            { es: 'Quiero una cama, por favor.', atb: { k: 'paco', a: 's-paco8', es: '¿Una cama? Sí... yo también tengo sueño.', lv: 'Gultu? Jā… man arī nāk miegs.' } },
            { ok: 1, a: 's-empa5', es: 'Quiero un cruasán, por favor.', lv: 'Es vēlos kruasānu, lūdzu.', tad: { k: 'paco', a: 's-paco9', es: 'Aquí tienes. Para ti es gratis.', lv: 'Lūdzu! Tev par brīvu.' } }] },
        { k: 'paco', a: 's-paco11', es: 'Para la tarta necesito un huevo y una manzana.', slept: 'Ko Pako vajag tortei?', v: [
            { lv: 'Pienu un sieru', atb: { k: 'paco', a: 's-paco1', es: 'No, no. Un huevo y una manzana.', lv: 'Nē, nē. Paklausies vēlreiz!' } },
            { ok: 1, lv: 'Olu un ābolu' },
            { lv: 'Zivi un maizi', atb: { k: 'paco', a: 's-paco1', es: 'No, no. Un huevo y una manzana.', lv: 'Nē, nē. Paklausies vēlreiz!' } }] },
        { k: 'empa', a: 's-empa6', es: '¿Una manzana de Lola?', lv: 'Ābolu no Lolas?' },
        { k: 'paco', a: 's-paco12', es: '¡No hablo con Lola! No le gusta mi música.', lv: 'Es nerunāju ar Lolu! Viņai nepatīk mana mūzika.', em: 'dusmas' },
        { n: 'Olu meklē laukos pie vistas. Ābolus tirgū pārdod Lola. Šķiet, ka tev būs jāsamierina divi ļoti lepni pārdevēji…' }
    ],
    lola0: [
        { k: 'lola', a: 's-lola1', es: '¡Hola, guapo! Hoy no vendo nada.', lv: 'Sveiks, skaistulīt! Šodien es neko nepārdodu.' },
        { k: 'lola', a: 's-lola2', es: '¿Quién quiere una manzana gris?', lv: 'Kurš grib pelēku ābolu?', em: 'sviedri' },
        { n: 'Vispirms noskenē ābolu, tad parunā ar Lolu vēlreiz.' }
    ],
    lola: [
        { k: 'lola', a: 's-lola3', es: '¡Fruta fresca! ¡Fruta bonita! ¡Hola, guapo!', lv: 'Svaigi augļi! Skaisti augļi! Sveiks, skaistulīt!', em: 'nots' },
        { k: 'lola', a: 's-lola6', es: '¿Qué quieres?', lv: 'Ko tu vēlies?', v: [
            { ok: 1, a: 's-empa7', es: 'Quiero una manzana, por favor.', lv: 'Es vēlos ābolu, lūdzu.' },
            { es: 'Quiero un pescado, por favor.', atb: { k: 'lola', a: 's-lola4', es: '¿Un pescado? ¡Pobrecito! ¡Tiene ojos tristes!', lv: 'Zivi? Nabadzīte! Tai ir skumjas acis!' } },
            { es: 'Quiero un gato, por favor.', atb: { k: 'lola', a: 's-lola5', es: 'El gato no es una fruta. ¡Y es de Rosa!', lv: 'Kaķis nav auglis. Un viņš pieder Rosai!' } }] },
        { k: 'lola', a: 's-lola9', es: '¿Para quién es la manzana?', lv: 'Kam ir šis ābols?', v: [
            { es: 'Es para la bicicleta.', atb: { k: 'lola', a: 's-lola7', es: '¿La bicicleta tiene hambre?', lv: 'Vai velosipēds ir izsalcis?' } },
            { es: 'Es para el gato.', atb: { k: 'lola', a: 's-lola8', es: '¿El gato? El gato come pescado.', lv: 'Kaķim? Kaķis ēd zivis.' } },
            { ok: 1, a: 's-empa8', es: 'Es para Paco y su tarta.', lv: 'Tas ir Pako un viņa tortei.' }] },
        { k: 'lola', a: 's-lola10', es: '¿Paco? ¡Uf! Paco canta muy mal.', lv: 'Pako? Uh! Pako ļoti slikti dzied.', em: 'dusmas' },
        { k: 'lola', a: 's-lola11', es: 'Pero su pan... su pan es muy bueno.', lv: 'Bet viņa maize… viņa maize ir ļoti laba.', em: 'sirds' },
        { k: 'lola', a: 's-lola12', es: 'La manzana es gratis. ¡Pero es un secreto!', lv: 'Ābols ir par brīvu. Bet tas ir noslēpums!' },
        { k: 'empa', a: 's-empa9', es: 'Gracias, Lola. ¡Hasta luego!', lv: 'Paldies, Lola! Uz tikšanos!' }
    ],
    paco3: [
        { k: 'paco', a: 's-paco13', es: '¡Un huevo y una manzana! ¡Perfecto!', lv: 'Ola un ābols! Lieliski!', em: 'izsauc' },
        { k: 'paco', a: 's-paco17', es: 'Mmm... ¿La manzana es de Lola?', lv: 'Hmm… Vai ābols ir no Lolas?', v: [
            { es: 'No, es de la vaca.', atb: { k: 'paco', a: 's-paco14', es: '¿La vaca vende manzanas?', lv: 'Vai govs pārdod ābolus?' } },
            { es: 'No hablo español.', atb: { k: 'paco', a: 's-paco15', es: '¡Pero hablas muy bien!', lv: 'Bet tu runā ļoti labi!' } },
            { ok: 1, a: 's-empa10', es: 'Sí. Y tu pan es muy bueno.', lv: 'Jā. Un tava maize ir ļoti laba.', tad: { k: 'paco', a: 's-paco16', es: '¿Es una frase de Lola? ¿De verdad?', lv: 'Vai to teica Lola? Patiešām?', em: 'sirds' } }] },
        { k: 'paco', a: 's-paco18', es: '¡Hoy canto una canción para Lola!', lv: 'Šodien es Lolai dziedāšu dziesmu!', em: 'nots' },
        { k: 'empa', a: 's-empa11', es: 'Ay, no...', lv: 'Ak nē…', em: 'sviedri' },
        { k: 'paco', a: 's-paco19', es: 'La tarta está en el horno. ¡Carmen trabaja mucho!', lv: 'Torte ir krāsnī. Karmena daudz strādā!' },
        { k: 'paco', a: 's-paco20', es: '¿Y tu abuela? Su barco está en la playa.', lv: 'Un tava vecmāmiņa? Viņas kuģis ir pludmalē.' },
        { n: 'Kamēr torte cepas, aizej uz pludmali pie kapteiņa Marko. Kapteinis ir ļoti drosmīgs. Vismaz tā viņš pats saka.' }
    ],
    capitan1: [
        { k: 'capitan', a: 's-capitan5', es: '¡Alto! ¿Quién eres?', lv: 'Stāt! Kas tu esi?', em: 'izsauc', v: [
            { es: 'Soy un pescado.', atb: { k: 'capitan', a: 's-capitan2', es: '¿Un pescado con mochila? Mmm... no.', lv: 'Zivs ar mugursomu? Hmm… nē.' } },
            { ok: 1, a: 's-empa12', es: 'Soy Empanadillo.', lv: 'Es esmu Empanadillo.', tad: { k: 'capitan', a: 's-capitan3', es: 'Mucho gusto. Soy Marco, un capitán muy valiente.', lv: 'Prieks iepazīties. Es esmu Marko, ļoti drosmīgs kapteinis.' } },
            { es: 'Soy la abuela.', atb: { k: 'capitan', a: 's-capitan4', es: 'La abuela tiene gafas. Tú no tienes gafas.', lv: 'Vecmāmiņai ir brilles. Tev nav briļļu.' } }] },
        { k: 'capitan', a: 's-capitan6', es: 'Bueno... tengo miedo del agua. Un poco.', lv: 'Nu… man ir bail no ūdens. Mazliet.', em: 'sviedri' },
        { k: 'empa', a: 's-empa13', es: '¿Un capitán con miedo del agua?', lv: 'Kapteinis, kuram bail no ūdens?' },
        { k: 'capitan', a: 's-capitan7', es: '¡Shhh! ¡La gaviota escucha!', lv: 'Kuš! Kaija klausās!', em: 'dusmas' },
        { k: 'capitan', a: 's-capitan8', es: 'Además, mi barco está gris.', lv: 'Turklāt mans kuģis ir pelēks.' },
        { n: 'Pelēks kuģis nevar doties jūrā pēc vecmāmiņas. Uzkāp uz laipas un noskenē to!' }
    ],
    capitan2: [
        { k: 'capitan', a: 's-capitan9', es: '¡Mi barco! ¡Qué bonito! ¡Muchas gracias!', lv: 'Mans kuģis! Cik skaists! Liels paldies!', em: 'sirds' },
        { k: 'capitan', a: 's-capitan10', es: 'Ahora no tengo miedo. Bueno... un poco.', lv: 'Tagad man nav bail. Nu… mazliet.', em: 'sviedri' },
        { k: 'empa', a: 's-empa14', es: '¡Tú eres muy valiente, capitán!', lv: 'Tu esi ļoti drosmīgs, kaptein!' },
        { k: 'capitan', a: 's-capitan11', es: 'La abuela llega a las cinco.', slept: 'Cikos ierodas vecmāmiņa?', v: [
            { lv: 'Četros', atb: { k: 'capitan', a: 's-capitan1', es: 'No, no. A las cinco.', lv: 'Nē, nē. Paklausies vēlreiz!' } },
            { lv: 'Septiņos', atb: { k: 'capitan', a: 's-capitan1', es: 'No, no. A las cinco.', lv: 'Nē, nē. Paklausies vēlreiz!' } },
            { ok: 1, lv: 'Piecos' }] },
        { k: 'capitan', a: 's-capitan12', es: 'El viaje es de diez minutos. ¡Qué aventura!', lv: 'Brauciens ilgst desmit minūtes. Kāds piedzīvojums!', em: 'izsauc' },
        { n: 'Līdz pieciem vēl ir laiks. Vecmāmiņai patīk krāsas, tāpēc noskenē visu, kas laukumā, tirgū, laukos un pludmalē vēl ir pelēks!' }
    ],
    krasas: [
        { n: 'Pasaule atkal ir krāsaina! No maiznīcas smaržo pēc ābolu tortes, un kāds tur dzied. Ļoti skaļi. Laiks doties pie Pako!' }
    ],
    paco4: [
        { k: 'paco', a: 's-paco21', es: '¡Lola, la, la! ¡Lola, la, la!', lv: 'Lola, la, la! Lola, la, la!', em: 'nots' },
        { k: 'paco', a: 's-paco22', es: '¡Ah, hola! ¡La tarta está lista!', lv: 'Ā, sveiks! Torte ir gatava!' },
        { k: 'empa', a: 's-empa15', es: '¡Qué bonita! Muchas gracias, Paco. Y gracias, Carmen.', lv: 'Cik skaista! Liels paldies, Pako. Un paldies, Karmena.', em: 'sirds' },
        { k: 'paco', a: 's-paco23', es: 'Lola está en la plaza. ¿Mi sombrero está bien?', lv: 'Lola ir laukumā. Vai mana cepure izskatās labi?', em: 'sviedri' },
        { k: 'empa', a: 's-empa16', es: 'Sí, Paco. Muy elegante.', lv: 'Jā, Pako. Ļoti eleganti.' },
        { n: 'Pako aizskrien pa priekšu un pa ceļam vēl skaļi trenējas dziedāt. Pulkstenis ir pieci. Laukumā jau gaida visi!' }
    ],
    abuela: [
        { k: 'abuela', a: 's-abuela4', es: '¡Empanadillo! ¡Mi amor!', lv: 'Empanadillo! Mans mīļais!', em: 'sirds' },
        { k: 'empa', a: 's-empa17', es: '¡Abuela! ¡Tu escáner es fantástico!', lv: 'Vecmāmiņ! Tavs skeneris ir fantastisks!' },
        { k: 'abuela', a: 's-abuela5', es: '¡Cuántos colores! ¡Qué bonito!', lv: 'Cik daudz krāsu! Cik skaisti!' },
        { k: 'lola', a: 's-lola13', es: 'Paco canta para mí. Canta muy mal... ¡y me gusta!', lv: 'Pako man dzied. Viņš dzied ļoti slikti… un man patīk!', em: 'sirds' },
        { k: 'paco', a: 's-paco24', es: '¡La, la, la!', lv: 'La, la, la!', em: 'nots' },
        { k: 'abuela', a: 's-abuela6', es: 'Paco habla con Lola, y los colores están aquí.', lv: 'Pako runā ar Lolu, un krāsas ir klāt.' },
        { n: 'Tātad vecmāmiņas vēstulē bija taisnība! Krāsas atgrieza ne tikai skeneris, bet arī sarunas.' },
        { k: 'abuela', a: 's-abuela7', es: '¿Y tú? ¿Recuerdas las palabras?', lv: 'Un tu? Vai atceries vārdus?' },
        { minas: 5 },
        { k: 'abuela', a: 's-abuela8', es: '¡Muy bien! ¡Eres un campeón! ¿Y qué es esto?', lv: 'Ļoti labi! Tu esi čempions! Un kas ir šis?', em: 'izsauc' },
        { n: 'Uz galda stāv pelēka torte. Noskenē pēdējo stāsta vārdu!' }
    ],
    beigas: [
        { k: 'abuela', a: 's-abuela11', es: '¡Una tarta de manzana! ¡Mi favorita!', lv: 'Ābolu torte! Mana mīļākā!', em: 'sirds' },
        { k: 'rosa', a: 's-rosa10', es: '¡Mi gato quiere tarta!', lv: 'Mans kaķis grib torti!' },
        { k: 'capitan', a: 's-capitan13', es: '¡Yo también! ¡Tengo mucha hambre!', lv: 'Es arī! Esmu ļoti izsalcis!', em: 'izsauc' },
        { k: 'abuela', a: 's-abuela12', es: 'Empanadillo, ahora el escáner es tuyo.', lv: 'Empanadillo, tagad skeneris ir tavs.' },
        { k: 'abuela', a: 's-abuela13', es: 'Y tengo un mapa nuevo. ¿Mañana vamos a México?', lv: 'Un man ir jauna karte. Vai rīt braucam uz Meksiku?', em: 'izsauc' },
        { k: 'empa', a: 's-empa18', es: '¡Sí, abuela! Pero primero, ¡la tarta!', lv: 'Jā, vecmāmiņ! Bet vispirms — torte!', em: 'sirds' }
    ],
    mina: { k: 'abuela', a: 's-abuela9', es: '¿Qué es esto?', lv: 'Kas tas ir?' },
    minaNe: { k: 'abuela', a: 's-abuela10', es: 'No, no es eso. ¡Tranquilo!', lv: 'Nē, tas nav tas. Mierīgi, pamēģini vēlreiz!' },
    // atgādinājumi, ja uzdevums vēl nav izpildīts
    atgadinat: {
        capitan: [
            { k: 'capitan', a: 's-capitan17', es: 'Mi barco está gris... ¡y yo también!', lv: 'Mans kuģis ir pelēks… un es arī!', em: 'sviedri' },
            { n: 'Uzkāp uz laipas un noskenē kuģi!' }
        ],
        paco6: [
            { k: 'paco', a: 's-paco28', es: '¿Esto es café o es agua del mar?', lv: 'Vai šī ir kafija vai jūras ūdens?', em: 'sviedri' },
            { n: 'Noskenē visu, kas maiznīcā vēl ir pelēks.' }
        ],
        paco8: [
            { k: 'paco', a: 's-paco29', es: 'Un huevo y una manzana. ¡Carmen espera!', lv: 'Olu un ābolu. Karmena gaida!' },
            { n: 'Olu meklē laukos pie vistas, ābolus tirgū pārdod Lola.' }
        ]
    },
    // pļāpas pēc kārtas, ja stāstā ar viņiem šobrīd nav jārunā
    sveiki: {
        rosa: [
            [{ k: 'rosa', a: 's-rosa11', es: '¿Mi gato? Come, duerme... y duerme.', lv: 'Mans kaķis? Ēd, guļ… un guļ.' }],
            [{ k: 'rosa', a: 's-rosa12', es: 'Paco canta otra vez. ¡Ay, mis orejas!', lv: 'Pako atkal dzied. Ai, manas ausis!', em: 'sviedri' }],
            [{ k: 'rosa', a: 's-rosa13', es: '¡Hasta luego, Empanadillo!', lv: 'Uz tikšanos, Empanadillo!' }]
        ],
        paco: [
            [{ k: 'paco', a: 's-paco25', es: 'Hoy Carmen tiene calor.', lv: 'Karmenai šodien ir karsti.' }],
            [{ k: 'paco', a: 's-paco26', es: 'Un secreto: hablo con el pan.', lv: 'Noslēpums: es runāju ar maizi.', em: 'sirds' }],
            [{ k: 'paco', a: 's-paco27', es: 'La, la, la... ¡Hasta luego!', lv: 'La, la, la… Uz tikšanos!', em: 'nots' }]
        ],
        lola: [
            [{ k: 'lola', a: 's-lola14', es: 'Mi plátano es muy guapo, ¿verdad?', lv: 'Mans banāns ir ļoti glīts, vai ne?', em: 'sirds' }],
            [{ k: 'lola', a: 's-lola15', es: 'El tomate es una fruta. ¡Es verdad!', lv: 'Tomāts ir auglis. Tā ir taisnība!' }],
            [{ k: 'lola', a: 's-lola16', es: '¡Buenos días, guapo!', lv: 'Labrīt, skaistulīt!' }]
        ],
        capitan: [
            [{ k: 'capitan', a: 's-capitan14', es: 'Me gusta el mar... desde la playa.', lv: 'Man patīk jūra… no pludmales.' }],
            [{ k: 'capitan', a: 's-capitan15', es: 'La gaviota come mi pan todos los días.', lv: 'Kaija katru dienu ēd manu maizi.', em: 'dusmas' }],
            [{ k: 'capitan', a: 's-capitan16', es: '¡Hola, marinero!', lv: 'Sveiks, jūrniek!' }]
        ],
        abuela: [
            [{ k: 'abuela', a: 's-abuela14', es: '¡Te quiero mucho!', lv: 'Es tevi ļoti mīlu!', em: 'sirds' }],
            [{ k: 'abuela', a: 's-abuela15', es: 'Tengo ochenta años y muchas aventuras.', lv: 'Man ir astoņdesmit gadu un daudz piedzīvojumu.' }],
            [{ k: 'abuela', a: 's-abuela16', es: 'Mmm... ¡qué rica está la tarta!', lv: 'Mmm… cik garšīga torte!' }]
        ]
    }
};
