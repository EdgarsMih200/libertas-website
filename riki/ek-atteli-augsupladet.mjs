// E-kursi: kursa attēlu (e-kursi-saturs/<kurss>/attels/*.png) augšupielāde KV glabātavā GK_FAILI, atslēga ek/<kurss>/attels/<nosaukums>.png.
// Lietošana: node riki/ek-atteli-augsupladet.mjs <kurss> [--remote | --local]
//   Augšupielādē visus attēlus; liekos KV ierakstus nedzēš. Nosaukumi: tikai a–z, 0–9 un «-».
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [kurss, ...opc] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(kurss || '')) { console.error('Lietošana: node riki/ek-atteli-augsupladet.mjs <kurss> [--remote|--local]'); process.exit(1); }
const kur = opc.includes('--remote') ? '--remote' : '--local';
const mape = path.join('e-kursi-saturs', kurss, 'attels');
const faili = fs.readdirSync(mape).filter((f) => f.endsWith('.png'));
const slikti = faili.filter((f) => !/^[a-z0-9-]+\.png$/.test(f));
if (slikti.length) { console.error('Nederīgi nosaukumi: ' + slikti.join(', ')); process.exit(1); }
const tmp = path.join(os.tmpdir(), `ek-atteli-${kurss}-${Date.now()}.json`);
fs.writeFileSync(tmp, JSON.stringify(faili.map((f) => ({ key: `ek/${kurss}/attels/${f}`, value: fs.readFileSync(path.join(mape, f)).toString('base64'), base64: true }))));
try {
  execFileSync('npx', ['--no-install', 'wrangler', 'kv', 'bulk', 'put', `"${tmp}"`, '--binding', 'GK_FAILI', kur], { stdio: 'inherit', shell: process.platform === 'win32' });
  console.log(`✓ ${kurss}: ${faili.length} attēli augšupielādēti (${kur}).`);
} finally { fs.rmSync(tmp, { force: true }); }
