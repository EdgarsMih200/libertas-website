# Spēles ieraksti -> docs/spele/skanas/: vārdi (vardi.js, <id>.mp3) un sarunas (stasts.js, <a>.mp3). Esošos izlaiž; --visi = pārtaisa visus.
# Palaist no repozitorija saknes: python riki/spele-audio.py
import asyncio, re, sys
from pathlib import Path
import edge_tts

MAPE = Path('docs/spele')
ELVIRA, ALVARO, XIMENA = 'es-ES-ElviraNeural', 'es-ES-AlvaroNeural', 'es-ES-XimenaNeural'
BALSIS = {  # varonis: (balss, ātrums, augstums)
    'vards': (ELVIRA, '-15%', '+0Hz'), 'rosa': (XIMENA, '-12%', '+0Hz'), 'lola': (ELVIRA, '-10%', '+25Hz'),
    'abuela': (ELVIRA, '-22%', '-25Hz'), 'paco': (ALVARO, '-12%', '+0Hz'), 'capitan': (ALVARO, '-15%', '-22Hz'),
    'empa': (ALVARO, '-10%', '+45Hz'),
}
VARDS = re.compile(r"id: '(\w+)', zona: '\w+', art: '(\w+)', es: '([^']+)'")
RINDA = re.compile(r"(?:k: '(\w+)'|ok: 1), a: '([\w-]+)', es: '([^']+)'")

async def main():
    darbi = [(i, f'{a} {e}', 'vards') for i, a, e in VARDS.findall((MAPE / 'vardi.js').read_text(encoding='utf-8'))]
    darbi += list({a: (a, e, k or 'empa') for k, a, e in RINDA.findall((MAPE / 'stasts.js').read_text(encoding='utf-8'))}.values())
    rinda = asyncio.Semaphore(10)
    async def viens(fails, teksts, kas):
        cels = MAPE / 'skanas' / f'{fails}.mp3'
        if cels.exists() and '--visi' not in sys.argv:
            return 0
        balss, atrums, augst = BALSIS[kas]
        async with rinda:
            await edge_tts.Communicate(teksts, balss, rate=atrums, pitch=augst).save(str(cels))
        return 1
    jauni = sum(await asyncio.gather(*(viens(*d) for d in darbi)))
    print(f'{len(darbi)} ieraksti, jauni: {jauni}')

asyncio.run(main())
