/* Stāsta sarunas. Rinda: { k: kurš runā, a: audio fails, es, lv } vai { n: 'stāstītāja teksts' }.
   v = atbilžu varianti (ok = pareizā; atb = ko sarunbiedrs saka uz nepareizo); slept = tulkojumu nerāda, jo par to ir jautājums.
   Pareizo atbildi Empanadillo pasaka skaļi. Valoda: A1, bez pavēles izteiksmes. Kārtība un nosacījumi: spele.js SOLI.
   Audio: python riki/spele-audio.py (balsis pēc k) -> skanas/<a>.mp3 */
window.SPELE.varoni = {
    empa: 'Empanadillo', rosa: 'Rosa', paco: 'Paco', lola: 'Lola', capitan: 'Marco', abuela: 'La abuela'
};
window.SPELE.sarunas = {
    kaste: [
        { n: 'Kastē ir dīvaina ierīce un vēstule no vecmāmiņas.' },
        { k: 'abuela', a: 's-abuela1', es: 'Hola, Empanadillo. Este es mi escáner.', lv: 'Sveiks, Empanadillo! Šis ir mans skeneris.' },
        { n: '„Kad pasaule aizmirst kādu vārdu, lieta zaudē krāsu. Skeneris atrod vārdu, un krāsa atgriežas.”' },
        { k: 'abuela', a: 's-abuela2', es: 'Las palabras son colores. ¡Buena suerte!', lv: 'Vārdi ir krāsas. Lai veicas!' },
        { n: 'Tagad skeneris ir tavs. Izmēģini to tepat mājās!' }
    ],
    atslega: [{ n: 'Džinkt! Kaut kas nokrita uz grīdas. Vai tā ir atslēga?' }],
    ara: [{ n: 'Arī ārā daudz kas ir kļuvis pelēks. Pie strūklakas stāv kaimiņiene Rosa.' }],
    rosa: [
        { k: 'rosa', a: 's-rosa1', es: '¡Hola, Empanadillo! ¿Qué tal?', lv: 'Sveiks, Empanadillo! Kā klājas?', v: [
            { es: 'Buenas noches.', atb: { k: 'rosa', a: 's-rosa2', es: '¿Buenas noches? ¡Es de día!', lv: 'Ar labu nakti? Ir diena!' } },
            { ok: 1, a: 's-empa1', es: 'Muy bien, gracias.', lv: 'Ļoti labi, paldies.' },
            { es: 'La mesa.', atb: { k: 'rosa', a: 's-rosa3', es: '¿La mesa? No entiendo.', lv: 'Galds? Nesaprotu.' } }] },
        { k: 'rosa', a: 's-rosa4', es: '¡Hoy llega tu abuela!', lv: 'Šodien atbrauc tava vecmāmiņa!' },
        { k: 'rosa', a: 's-rosa5', es: 'Necesitamos una tarta.', lv: 'Mums vajag torti.' },
        { k: 'rosa', a: 's-rosa6', es: 'Paco está en la panadería.', lv: 'Pako ir maiznīcā.' },
        { n: 'Maiznīca ir māja ar svītraino jumtiņu, pa labi no tavas mājas.' }
    ],
    paco1: [
        { k: 'paco', a: 's-paco1', es: '¡Buenos días! Soy Paco.', lv: 'Labrīt! Es esmu Pako.' },
        { k: 'empa', a: 's-empa2', es: 'Hola. Necesito una tarta para mi abuela.', lv: 'Sveiki! Man vajag torti vecmāmiņai.' },
        { k: 'paco', a: 's-paco2', es: '¡Claro! Pero todo está gris...', lv: 'Protams! Bet viss ir pelēks…' },
        { n: 'Pako vairs neatceras, kā sauc viņa preces. Palīdzi viņam ar skeneri!' }
    ],
    paco2: [
        { k: 'paco', a: 's-paco3', es: '¡Muchas gracias! ¿Qué quieres?', lv: 'Liels paldies! Ko tu vēlies?', v: [
            { es: 'Quiero un horno, por favor.', atb: { k: 'paco', a: 's-paco4', es: '¿Un horno? ¡Es muy grande!', lv: 'Krāsni? Tā ir ļoti liela!' } },
            { es: 'Quiero una cama, por favor.', atb: { k: 'paco', a: 's-paco5', es: '¿Una cama? ¡Esto es una panadería!', lv: 'Gultu? Šī ir maiznīca!' } },
            { ok: 1, a: 's-empa3', es: 'Quiero un cruasán, por favor.', lv: 'Es vēlos kruasānu, lūdzu.' }] },
        { k: 'paco', a: 's-paco6', es: 'Aquí tienes.', lv: 'Lūdzu!' },
        { k: 'paco', a: 's-paco7', es: 'Para la tarta necesito un huevo y una manzana.', slept: 'Ko Pako vajag tortei?', v: [
            { lv: 'Pienu un sieru', atb: { k: 'paco', a: 's-paco8', es: 'No. Un huevo y una manzana.', lv: 'Nē. Paklausies vēlreiz!' } },
            { ok: 1, lv: 'Olu un ābolu' },
            { lv: 'Zivi un maizi', atb: { k: 'paco', a: 's-paco8', es: 'No. Un huevo y una manzana.', lv: 'Nē. Paklausies vēlreiz!' } }] },
        { n: 'Olu meklē laukos pie vistas. Ābolus tirgū pārdod Lola.' }
    ],
    lola0: [
        { k: 'lola', a: 's-lola1', es: '¡Hola! Mi manzana está gris...', lv: 'Sveiks! Mans ābols ir pelēks…' },
        { n: 'Vispirms noskenē ābolu, tad parunā ar Lolu vēlreiz.' }
    ],
    lola: [
        { k: 'lola', a: 's-lola2', es: '¡Hola! ¿Qué quieres?', lv: 'Sveiks! Ko tu vēlies?', v: [
            { ok: 1, a: 's-empa4', es: 'Quiero una manzana, por favor.', lv: 'Es vēlos ābolu, lūdzu.' },
            { es: 'Quiero un pescado, por favor.', atb: { k: 'lola', a: 's-lola3', es: '¿Un pescado para una tarta?', lv: 'Zivi tortei?' } },
            { es: 'Quiero un gato, por favor.', atb: { k: 'lola', a: 's-lola4', es: '¡El gato no es una fruta!', lv: 'Kaķis nav auglis!' } }] },
        { k: 'lola', a: 's-lola5', es: 'Aquí tienes. Es un euro.', lv: 'Lūdzu! Viens eiro.' },
        { k: 'empa', a: 's-empa5', es: 'Gracias. ¡Adiós!', lv: 'Paldies. Uz redzēšanos!' }
    ],
    paco3: [
        { k: 'paco', a: 's-paco9', es: '¡Un huevo y una manzana! ¡Perfecto!', lv: 'Ola un ābols! Lieliski!' },
        { k: 'paco', a: 's-paco10', es: 'La tarta está en el horno.', lv: 'Torte ir krāsnī.' },
        { k: 'paco', a: 's-paco11', es: 'El barco de la abuela está en la playa.', lv: 'Vecmāmiņas kuģis ir pludmalē.' },
        { n: 'Kamēr torte cepas, aizej uz pludmali pie kapteiņa Marko.' }
    ],
    capitan1: [
        { k: 'capitan', a: 's-capitan1', es: '¡Hola! Soy el capitán Marco.', lv: 'Sveiks! Es esmu kapteinis Marko.' },
        { k: 'capitan', a: 's-capitan2', es: 'Mi barco está gris.', lv: 'Mans kuģis ir pelēks.' },
        { n: 'Pelēks kuģis nevar doties jūrā pēc vecmāmiņas. Uzkāp uz laipas un noskenē to!' }
    ],
    capitan2: [
        { k: 'capitan', a: 's-capitan3', es: '¡Qué bonito! ¡Muchas gracias!', lv: 'Cik skaists! Liels paldies!' },
        { k: 'capitan', a: 's-capitan4', es: 'La abuela llega a las cinco.', slept: 'Cikos ierodas vecmāmiņa?', v: [
            { lv: 'Četros', atb: { k: 'capitan', a: 's-capitan5', es: 'No. A las cinco.', lv: 'Nē. Paklausies vēlreiz!' } },
            { lv: 'Septiņos', atb: { k: 'capitan', a: 's-capitan5', es: 'No. A las cinco.', lv: 'Nē. Paklausies vēlreiz!' } },
            { ok: 1, lv: 'Piecos' }] },
        { n: 'Līdz pieciem vēl ir laiks. Vecmāmiņai patīk krāsas, tāpēc noskenē visu, kas laukumā, tirgū, laukos un pludmalē vēl ir pelēks!' }
    ],
    krasas: [{ n: 'Pasaule atkal ir krāsaina! No maiznīcas smaržo pēc ābolu tortes. Laiks doties pie Pako!' }],
    paco4: [
        { k: 'paco', a: 's-paco12', es: '¡La tarta está lista!', lv: 'Torte ir gatava!' },
        { k: 'empa', a: 's-empa6', es: '¡Qué bonita! Muchas gracias, Paco.', lv: 'Cik skaista! Liels paldies, Pako.' },
        { n: 'Pulkstenis ir pieci. Vecmāmiņa jau gaida laukumā!' }
    ],
    abuela: [
        { k: 'abuela', a: 's-abuela3', es: '¡Hola, mi amor!', lv: 'Sveiks, mans mīļais!' },
        { k: 'abuela', a: 's-abuela4', es: '¡Cuántos colores! ¡Qué bonito!', lv: 'Cik daudz krāsu! Cik skaisti!' },
        { k: 'abuela', a: 's-abuela5', es: '¿Recuerdas las palabras?', lv: 'Vai tu atceries vārdus?' },
        { minas: 5 },
        { k: 'abuela', a: 's-abuela6', es: '¡Muy bien! ¿Y qué es esto?', lv: 'Ļoti labi! Un kas ir šis?' },
        { n: 'Uz galda stāv pelēka torte. Noskenē pēdējo stāsta vārdu!' }
    ],
    mina: { k: 'abuela', a: 's-abuela7', es: '¿Qué es esto?', lv: 'Kas tas ir?' },
    minaNe: { k: 'abuela', a: 's-abuela8', es: 'No, no es eso.', lv: 'Nē, tas nav tas. Pamēģini vēlreiz!' },
    beigas: [
        { k: 'abuela', a: 's-abuela9', es: '¡Una tarta de manzana! Muchas gracias.', lv: 'Ābolu torte! Liels paldies.' },
        { k: 'empa', a: 's-empa7', es: '¡Bienvenida a casa, abuela!', lv: 'Laipni lūdzam mājās, vecmāmiņ!' }
    ],
    // ja stāstā ar viņiem šobrīd nav jārunā
    sveiki: {
        rosa: [{ k: 'rosa', a: 's-rosa7', es: '¡Hasta luego, Empanadillo!', lv: 'Uz tikšanos, Empanadillo!' }],
        paco: [{ k: 'paco', a: 's-paco13', es: '¡Hasta luego!', lv: 'Uz tikšanos!' }],
        lola: [{ k: 'lola', a: 's-lola6', es: '¡Hola! ¡Buenos días!', lv: 'Sveiks! Labrīt!' }],
        capitan: [{ k: 'capitan', a: 's-capitan6', es: '¡Hola! Me gusta el mar.', lv: 'Sveiks! Man patīk jūra.' }],
        abuela: [{ k: 'abuela', a: 's-abuela10', es: '¡Te quiero mucho!', lv: 'Es tevi ļoti mīlu!' }]
    }
};
