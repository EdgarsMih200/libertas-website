# Spēles vārdu ieraksti: docs/spele/vardi.js -> docs/spele/skanas/<id>.mp3 (jau esošos izlaiž; --visi = pārtaisa visus)
# Palaist no repozitorija saknes: python riki/spele-audio.py
import asyncio, re, sys
from pathlib import Path
import edge_tts

MAPE = Path('docs/spele')
VARDS = re.compile(r"id: '(\w+)', zona: '\w+', art: '(\w+)', es: '([^']+)'")

async def main():
    for vid, art, es in VARDS.findall((MAPE / 'vardi.js').read_text(encoding='utf-8')):
        cels = MAPE / 'skanas' / f'{vid}.mp3'
        if cels.exists() and '--visi' not in sys.argv:
            continue
        await edge_tts.Communicate(f'{art} {es}', 'es-ES-ElviraNeural', rate='-15%').save(str(cels))
        print(cels, cels.stat().st_size)

asyncio.run(main())
