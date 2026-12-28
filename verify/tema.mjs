import assert from 'node:assert/strict';
import {balik, kontur, gantiDenganTinta} from '../apps/desktop/frontend/src/lib/pirlo.ts';

for (const mode of ['light','dark']) {
  assert.ok(['light','dark'].includes(balik(mode)));
  assert.notEqual(balik(mode),mode);
  assert.equal(balik(balik(mode)),mode);
}
for (let i=0; i<=100; i++) {
  for (let j=0; j<=100; j++) {
    const d=kontur(i/100,j/100);
    assert.ok(d > -.29 && d < 1.75);
  }
}
let jumlah=0;
globalThis.document={documentElement:{dataset:{tenang:'true'}}, startViewTransition(){throw Error('Animasi aktif')}};
gantiDenganTinta(()=>jumlah++);
assert.equal(jumlah,1);
document.documentElement.dataset.tenang='false';
globalThis.matchMedia=()=>({matches:true});
gantiDenganTinta(()=>jumlah++);
assert.equal(jumlah,2);
console.log('Dua mode, 10.201 titik dan dua jalur tanpa animasi lulus.');
