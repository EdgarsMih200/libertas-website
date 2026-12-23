/* Spēles vārdi. Jauns vārds = rinda šeit + zīmējums zimejumi.js ar to pašu id + vieta pasaulē (x, y = apakšas vidus, pikseļos).
   uz = cik pikseļu virs zemes priekšmets stāv (tirgus letes); p = pamatnes izmērs [platums, dziļums], kam nevar iet cauri (nav = var).
   Audio: python riki/spele-audio.py -> skanas/<id>.mp3 */
window.SPELE = {
    zonas: [
        { id: 'plaza', es: 'La plaza', lv: 'laukums' },
        { id: 'mercado', es: 'El mercado', lv: 'tirgus' },
        { id: 'campo', es: 'El campo', lv: 'lauki' },
        { id: 'playa', es: 'La playa', lv: 'pludmale' }
    ],
    vardi: [
        { id: 'fuente', zona: 'plaza', art: 'la', es: 'fuente', lv: 'strūklaka', x: 448, y: 256, p: [52, 26] },
        { id: 'casa', zona: 'plaza', art: 'la', es: 'casa', lv: 'māja', x: 448, y: 140, p: [72, 30] },
        { id: 'banco', zona: 'plaza', art: 'el', es: 'banco', lv: 'sols', x: 352, y: 216, p: [34, 10] },
        { id: 'gato', zona: 'plaza', art: 'el', es: 'gato', lv: 'kaķis', x: 552, y: 206, p: [16, 8] },
        { id: 'bicicleta', zona: 'plaza', art: 'la', es: 'bicicleta', lv: 'velosipēds', x: 532, y: 300, p: [36, 8] },
        { id: 'queso', zona: 'mercado', art: 'el', es: 'queso', lv: 'siers', x: 648, y: 200, uz: 17 },
        { id: 'manzana', zona: 'mercado', art: 'la', es: 'manzana', lv: 'ābols', x: 724, y: 200, uz: 17 },
        { id: 'naranja', zona: 'mercado', art: 'la', es: 'naranja', lv: 'apelsīns', x: 800, y: 200, uz: 17 },
        { id: 'pan', zona: 'mercado', art: 'el', es: 'pan', lv: 'maize', x: 684, y: 312, uz: 17 },
        { id: 'pescado', zona: 'mercado', art: 'el', es: 'pescado', lv: 'zivs', x: 772, y: 312, uz: 17 },
        { id: 'vaca', zona: 'campo', art: 'la', es: 'vaca', lv: 'govs', x: 112, y: 188, p: [36, 10] },
        { id: 'arbol', zona: 'campo', art: 'el', es: 'árbol', lv: 'koks', x: 224, y: 184, p: [14, 10] },
        { id: 'gallina', zona: 'campo', art: 'la', es: 'gallina', lv: 'vista', x: 176, y: 306, p: [16, 8] },
        { id: 'flor', zona: 'campo', art: 'la', es: 'flor', lv: 'puķe', x: 262, y: 330, p: [10, 8] },
        { id: 'mariposa', zona: 'campo', art: 'la', es: 'mariposa', lv: 'tauriņš', x: 80, y: 322, uz: 14 },
        { id: 'palmera', zona: 'playa', art: 'la', es: 'palmera', lv: 'palma', x: 120, y: 444, p: [12, 10] },
        { id: 'sombrilla', zona: 'playa', art: 'la', es: 'sombrilla', lv: 'saulessargs', x: 262, y: 454, p: [12, 10] },
        { id: 'pelota', zona: 'playa', art: 'la', es: 'pelota', lv: 'bumba', x: 372, y: 458, p: [14, 8] },
        { id: 'cangrejo', zona: 'playa', art: 'el', es: 'cangrejo', lv: 'krabis', x: 520, y: 460, p: [20, 8] },
        { id: 'barco', zona: 'playa', art: 'el', es: 'barco', lv: 'kuģis', x: 682, y: 530, p: [50, 12] }
    ]
};
