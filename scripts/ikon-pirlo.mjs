import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

// Bentuk dasar dibagi antara logo, ikon pilihan dan paket desktop.
const wajah = readFileSync('docs/pirlo.svg', 'utf8').split('</title>')[1].split('</svg>')[0];
const ikon = [
  ['luna', '#201741', '#7057af', '#c6bfff', '#8464c0', '#fff4db',
    '<path fill="#fff5c4" d="M52 6A18 18 0 1 0 74 28Q50 31 52 6Z"/><path d="M94 5l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM23 70l3 6 6 2-6 3-3 6-3-6-6-3 6-2z"/>'],
  ['sakura', '#f9c9b2', '#c34768', '#fff0da', '#d27a67', '#fffaf0',
    '<path stroke="#fff7df" fill="none" stroke-width="3" d="M0 98Q100 67 102 0"/><g fill="#ffe3ec">'+[0,72,144,216,288].map(sudut=>'<ellipse cx="98" cy="15" rx="7" ry="12" transform="rotate('+sudut+' 98 25)"/>').join('')+'</g><circle cx="98" cy="25" r="6" fill="#ffb844"/>'],
  ['tide', '#72ebdd', '#095592', '#90e3d9', '#218795', '#ecfff6',
    '<path fill="#05648c" d="M0 83Q35 40 70 79T128 63V128H0Z"/><path fill="#c9fff4" d="M0 87Q37 49 80 88T128 69V78Q112 123 70 93T0 99Z"/><g fill="none" stroke="#faffff" stroke-width="3"><circle cx="98" cy="16" r="6"/><circle cx="78" cy="24" r="3"/></g>'],
  ['ember', '#ffcb60', '#bf3426', '#ffac51', '#bd4e22', '#ffedc5',
    '<circle cx="65" cy="39" r="32" fill="#fff2a0"/><path fill="#ce4727" d="M0 41L32 68 100 55 128 29V128H0Z"/><path fill="#872637" d="M0 72L64 102 128 60V128H0Z"/>'],
  ['graphite', '#535a67', '#111421', '#949cab', '#464959', '#ecedef',
    '<path fill="#161724" d="M0 0H128L0 128Z"/><path stroke="#b9e7f2" stroke-width="4" fill="none" d="M16 28V16H28M100 112H112V100"/><path fill="#ffe4a0" d="M55 12h18l-9 13Z"/>'],
];

async function simpanIco(png, tujuan) {
  const ukuran = [16, 24, 32, 48, 64, 128, 256];
  const daftar = await Promise.all(ukuran.map(sisi => sharp(png).resize(sisi).png().toBuffer()));
  const kepala = Buffer.alloc(6 + 16 * ukuran.length);
  kepala.writeUInt16LE(1, 2);
  kepala.writeUInt16LE(ukuran.length, 4);
  let posisi = kepala.length;
  daftar.forEach((isi, i) => {
    const awal = 6 + 16 * i;
    kepala[awal] = kepala[awal + 1] = ukuran[i] % 256;
    kepala.writeUInt16LE(1, awal + 4);
    kepala.writeUInt16LE(32, awal + 6);
    kepala.writeUInt32LE(isi.length, awal + 8);
    kepala.writeUInt32LE(posisi, awal + 12);
    posisi += isi.length;
  });
  writeFileSync(tujuan, Buffer.concat([kepala, ...daftar]));
}

const folder = 'apps/desktop/internal/api/appicons';
for (const [nama, atas, bawah, bulu, belang, dagu, motif] of ikon) {
  const kucing = wajah.replaceAll('#ed9252', bulu).replaceAll('#9e4933', belang)
    .replaceAll('#ffe4ba', dagu).replaceAll('#42231c', '#2b1c29');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="1024" height="1024">
    <defs><linearGradient id="langit" x2=".25" y2="1"><stop stop-color="${atas}"/><stop offset="1" stop-color="${bawah}"/></linearGradient>
    <clipPath id="bingkai"><rect width="128" height="128" rx="29"/></clipPath></defs>
    <g clip-path="url(#bingkai)" fill="#fff"><rect width="128" height="128" fill="url(#langit)"/>${motif}
    <g transform="translate(16 27) scale(.75)">${kucing}</g></g></svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  writeFileSync(folder + '/mac/' + nama + '.png', png);
  await sharp(png).resize(512).toFile(folder + '/linux/' + nama + '.png');
  await sharp(png).resize(192).toFile('apps/desktop/frontend/src/lib/assets/app-icons/' + nama + '.png');
  await simpanIco(png, folder + '/windows/' + nama + '.ico');
}
