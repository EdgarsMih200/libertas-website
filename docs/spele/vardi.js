/* Spēles vārdi. Jauns vārds = rinda šeit + zīmējums zimejumi.js ar to pašu id + vieta (x, y = apakšas vidus, pikseļos).
   Zonas casa un panaderia ir atsevišķas telpas, pārējās ir vienā pasaulē.
   uz = pikseļi virs zemes (letes, siena); p = pamatne [platums, dziļums], kam nevar iet cauri; sn = pamatne tikai attāluma mērīšanai;
   z = zīmēšanas secības nobīde; no = redzams no šī stāsta soļa (spele.js SOLI).
   Audio: python riki/spele-audio.py -> skanas/<id>.mp3 */
window.SPELE = {
    zonas: [
        { id: 'casa', es: 'En casa', lv: 'mājas' },
        { id: 'plaza', es: 'La plaza', lv: 'laukums' },
        { id: 'panaderia', es: 'La panadería', lv: 'maiznīca' },
        { id: 'mercado', es: 'El mercado', lv: 'tirgus' },
        { id: 'campo', es: 'El campo', lv: 'lauki' },
        { id: 'playa', es: 'La playa', lv: 'pludmale' }
    ],
    vardi: [
        { id: 'cama', zona: 'casa', art: 'la', es: 'cama', lv: 'gulta', x: 40, y: 128, p: [44, 44] },
        { id: 'mesa', zona: 'casa', art: 'la', es: 'mesa', lv: 'galds', x: 150, y: 142, p: [42, 14] },
        { id: 'silla', zona: 'casa', art: 'la', es: 'silla', lv: 'krēsls', x: 106, y: 142, p: [16, 10] },
        { id: 'lampara', zona: 'casa', art: 'la', es: 'lámpara', lv: 'lampa', x: 122, y: 84, p: [10, 8] },
        { id: 'libro', zona: 'casa', art: 'el', es: 'libro', lv: 'grāmata', x: 152, y: 142, uz: 21, z: .5, sn: [42, 14] },
        { id: 'reloj', zona: 'casa', art: 'el', es: 'reloj', lv: 'pulkstenis', x: 186, y: 64, uz: 26 },
        { id: 'ventana', zona: 'casa', art: 'la', es: 'ventana', lv: 'logs', x: 40, y: 64, uz: 22, sn: [44, 6] },
        { id: 'espejo', zona: 'casa', art: 'el', es: 'espejo', lv: 'spogulis', x: 92, y: 64, uz: 14 },
        { id: 'planta', zona: 'casa', art: 'la', es: 'planta', lv: 'augs', x: 216, y: 84, p: [14, 8] },
        { id: 'llave', zona: 'casa', art: 'la', es: 'llave', lv: 'atslēga', x: 196, y: 172, no: 2 },
        { id: 'puerta', zona: 'casa', art: 'la', es: 'puerta', lv: 'durvis', x: 254, y: 65 },

        { id: 'fuente', zona: 'plaza', art: 'la', es: 'fuente', lv: 'strūklaka', x: 448, y: 256, p: [52, 26] },
        { id: 'casa', zona: 'plaza', art: 'la', es: 'casa', lv: 'māja', x: 448, y: 140, p: [72, 30] },
        { id: 'banco', zona: 'plaza', art: 'el', es: 'banco', lv: 'sols', x: 352, y: 216, p: [34, 10] },
        { id: 'gato', zona: 'plaza', art: 'el', es: 'gato', lv: 'kaķis', x: 552, y: 206, p: [16, 8] },
        { id: 'perro', zona: 'plaza', art: 'el', es: 'perro', lv: 'suns', x: 408, y: 350, p: [20, 8] },
        { id: 'bicicleta', zona: 'plaza', art: 'la', es: 'bicicleta', lv: 'velosipēds', x: 540, y: 300, p: [36, 8] },
        { id: 'farola', zona: 'plaza', art: 'la', es: 'farola', lv: 'laterna', x: 524, y: 182, p: [8, 6] },
        { id: 'tarta', zona: 'plaza', art: 'la', es: 'tarta', lv: 'torte', x: 466, y: 306, uz: 21, z: .5, sn: [42, 14], no: 15 },

        { id: 'horno', zona: 'panaderia', art: 'el', es: 'horno', lv: 'krāsns', x: 32, y: 88, p: [44, 22] },
        { id: 'harina', zona: 'panaderia', art: 'la', es: 'harina', lv: 'milti', x: 34, y: 150, p: [22, 10] },
        { id: 'pan', zona: 'panaderia', art: 'el', es: 'pan', lv: 'maize', x: 128, y: 130, uz: 17, z: .5, sn: [30, 18] },
        { id: 'cruasan', zona: 'panaderia', art: 'el', es: 'cruasán', lv: 'kruasāns', x: 162, y: 130, uz: 17, z: .5, sn: [30, 18] },
        { id: 'galleta', zona: 'panaderia', art: 'la', es: 'galleta', lv: 'cepums', x: 192, y: 130, uz: 17, z: .5, sn: [30, 18] },
        { id: 'cafe', zona: 'panaderia', art: 'el', es: 'café', lv: 'kafija', x: 220, y: 130, uz: 17, z: .5, sn: [30, 18] },
        { id: 'leche', zona: 'panaderia', art: 'la', es: 'leche', lv: 'piens', x: 250, y: 130, uz: 17, z: .5, sn: [30, 18] },

        { id: 'queso', zona: 'mercado', art: 'el', es: 'queso', lv: 'siers', x: 648, y: 200, uz: 17, z: .5, sn: [30, 18] },
        { id: 'manzana', zona: 'mercado', art: 'la', es: 'manzana', lv: 'ābols', x: 724, y: 200, uz: 17, z: .5, sn: [30, 18] },
        { id: 'naranja', zona: 'mercado', art: 'la', es: 'naranja', lv: 'apelsīns', x: 800, y: 200, uz: 17, z: .5, sn: [30, 18] },
        { id: 'tomate', zona: 'mercado', art: 'el', es: 'tomate', lv: 'tomāts', x: 684, y: 312, uz: 17, z: .5, sn: [30, 18] },
        { id: 'platano', zona: 'mercado', art: 'el', es: 'plátano', lv: 'banāns', x: 756, y: 312, uz: 17, z: .5, sn: [30, 18] },
        { id: 'pescado', zona: 'mercado', art: 'el', es: 'pescado', lv: 'zivs', x: 828, y: 312, uz: 17, z: .5, sn: [30, 18] },
        { id: 'cesta', zona: 'mercado', art: 'la', es: 'cesta', lv: 'grozs', x: 632, y: 268, p: [18, 8] },

        { id: 'vaca', zona: 'campo', art: 'la', es: 'vaca', lv: 'govs', x: 112, y: 188, p: [36, 10] },
        { id: 'arbol', zona: 'campo', art: 'el', es: 'árbol', lv: 'koks', x: 224, y: 184, p: [14, 10] },
        { id: 'caballo', zona: 'campo', art: 'el', es: 'caballo', lv: 'zirgs', x: 252, y: 286, p: [34, 8] },
        { id: 'gallina', zona: 'campo', art: 'la', es: 'gallina', lv: 'vista', x: 166, y: 306, p: [16, 8] },
        { id: 'huevo', zona: 'campo', art: 'el', es: 'huevo', lv: 'ola', x: 194, y: 312 },
        { id: 'flor', zona: 'campo', art: 'la', es: 'flor', lv: 'puķe', x: 250, y: 342, p: [10, 8] },
        { id: 'mariposa', zona: 'campo', art: 'la', es: 'mariposa', lv: 'tauriņš', x: 80, y: 322, uz: 14 },
        { id: 'tractor', zona: 'campo', art: 'el', es: 'tractor', lv: 'traktors', x: 150, y: 366, p: [42, 12] },

        { id: 'palmera', zona: 'playa', art: 'la', es: 'palmera', lv: 'palma', x: 120, y: 450, p: [12, 10] },
        { id: 'sombrilla', zona: 'playa', art: 'la', es: 'sombrilla', lv: 'saulessargs', x: 262, y: 454, p: [12, 10] },
        { id: 'toalla', zona: 'playa', art: 'la', es: 'toalla', lv: 'dvielis', x: 306, y: 470, z: -40 },
        { id: 'pelota', zona: 'playa', art: 'la', es: 'pelota', lv: 'bumba', x: 372, y: 458, p: [14, 8] },
        { id: 'estrella', zona: 'playa', art: 'la', es: 'estrella de mar', lv: 'jūras zvaigzne', x: 184, y: 466 },
        { id: 'concha', zona: 'playa', art: 'la', es: 'concha', lv: 'gliemežvāks', x: 204, y: 418 },
        { id: 'gaviota', zona: 'playa', art: 'la', es: 'gaviota', lv: 'kaija', x: 476, y: 424, p: [14, 6] },
        { id: 'cangrejo', zona: 'playa', art: 'el', es: 'cangrejo', lv: 'krabis', x: 520, y: 460, p: [20, 8] },
        { id: 'barco', zona: 'playa', art: 'el', es: 'barco', lv: 'kuģis', x: 682, y: 530, p: [50, 12] }
    ]
};
